import assert from "node:assert/strict"
import test from "node:test"
import { ATTRIBUTION_STORAGE_KEY } from "./attribution.ts"
import {
  VIRAL_LOOPS_CAMPAIGN_ID,
  X_COMPLETE_REGISTRATION_EVENT_ID,
  attachWaitlistConversionTracking,
  isSuccessfulParticipation,
  reduceConversion,
} from "./waitlist-conversion.ts"

const PARTICIPATION_EVENT = `VL:${VIRAL_LOOPS_CAMPAIGN_ID}:participation`

class DomElement {
  tagName: string
  classList: { contains(name: string): boolean }

  constructor(tagName: string, classNames: string[] = []) {
    this.tagName = tagName
    this.classList = {
      contains: (name: string) => classNames.includes(name),
    }
  }
}

globalThis.Element = DomElement as unknown as typeof Element

const SUCCESS = { errors: {}, isNew: true, referralCode: "abc" }
const DUPLICATE_USER = { user: { email: "a@example.com" } }

type Listener = (event: Event) => void

function createEmitter() {
  const listeners = new Map<string, Listener[]>()
  return {
    addEventListener(type: string, listener: Listener) {
      const list = listeners.get(type) ?? []
      list.push(listener)
      listeners.set(type, list)
    },
    removeEventListener(type: string, listener: Listener) {
      const list = listeners.get(type) ?? []
      listeners.set(
        type,
        list.filter((item) => item !== listener)
      )
    },
    dispatch(event: Event) {
      for (const listener of [...(listeners.get(event.type) ?? [])]) {
        listener(event)
      }
    },
  }
}

function createHost(extras?: {
  localStorage?: { getItem(key: string): string | null }
  navigator?: { sendBeacon?: (url: string, data?: BodyInit | null) => boolean }
  fetch?: (input: RequestInfo | URL, init?: RequestInit) => Promise<Response>
}) {
  const documentEmitter = createEmitter()
  const windowEmitter = createEmitter()
  const calls: unknown[][] = []
  const windowObject = Object.assign(windowEmitter, {
    twq: (...args: unknown[]) => {
      calls.push(args)
    },
  })
  if (extras?.localStorage) windowObject.localStorage = extras.localStorage
  if (extras?.navigator) windowObject.navigator = extras.navigator
  if (extras?.fetch) windowObject.fetch = extras.fetch
  const host = {
    document: documentEmitter,
    window: windowObject,
    calls,
  }
  const detach = attachWaitlistConversionTracking(
    host as unknown as {
      window: Window & { twq?: (...args: unknown[]) => void }
      document: Document
    }
  )
  return { ...host, detach }
}

function widgetEvent(
  kind: "click" | "submit" | "enter" | "other-key" | "outside"
) {
  const widget = new DomElement("FORM-WIDGET")
  let path: DomElement[]
  let type = kind
  let key: string | undefined

  if (kind === "click") {
    path = [new DomElement("BUTTON", ["participation-submit"]), widget]
  } else if (kind === "submit") {
    path = [new DomElement("FORM"), widget]
  } else if (kind === "enter" || kind === "other-key") {
    type = "keydown"
    key = kind === "enter" ? "Enter" : "a"
    path = [new DomElement("INPUT"), widget]
  } else {
    type = "click"
    path = [new DomElement("BUTTON", ["participation-submit"])]
  }

  return {
    type,
    key,
    composedPath: () => path,
  } as unknown as Event
}

function participation(detail: unknown) {
  return {
    type: PARTICIPATION_EVENT,
    detail,
  } as unknown as Event
}

function assertNotFired(calls: unknown[][]) {
  assert.deepEqual(calls, [])
}

function assertFiredOnce(calls: unknown[][]) {
  assert.deepEqual(calls, [["event", X_COMPLETE_REGISTRATION_EVENT_ID, {}]])
}

/**
 * The homepage section, the Get Access popup, and /register-interest all
 * embed the same Viral Loops form-widget. One document-level listener sees
 * each of them. These cases mock that widget's events and never call Viral Loops.
 */
const surfaces = [
  { name: "homepage", attempt: "click" as const },
  { name: "get access popup", attempt: "click" as const },
  { name: "register-interest", attempt: "submit" as const },
]

const idle = { pending: false, fired: false }

test("page load participation does not fire", () => {
  const next = reduceConversion(idle, {
    type: "participation",
    detail: { errors: {}, isNew: true },
  })
  assert.equal(next.shouldFire, false)
  assert.equal(next.fired, false)
})

test("a failed submit does not fire and clears the attempt", () => {
  const pending = reduceConversion(idle, { type: "attempt" })
  const next = reduceConversion(pending, {
    type: "participation",
    detail: { errors: { email: "Participation failed because your data is invalid" } },
  })
  assert.equal(next.shouldFire, false)
  assert.equal(next.pending, false)
})

test("expired and trial-limit responses do not fire", () => {
  const pending = reduceConversion(idle, { type: "attempt" })
  assert.equal(
    reduceConversion(pending, {
      type: "participation",
      detail: { errors: {}, expired: true },
    }).shouldFire,
    false
  )
  assert.equal(
    reduceConversion(pending, {
      type: "participation",
      detail: { errors: {}, trialLimitReached: true },
    }).shouldFire,
    false
  )
})

test("a successful submit fires once", () => {
  const pending = reduceConversion(idle, { type: "attempt" })
  const success = reduceConversion(pending, {
    type: "participation",
    detail: { errors: {}, isNew: true, referralCode: "abc" },
  })
  assert.equal(success.shouldFire, true)
  assert.equal(success.fired, true)

  const duplicate = reduceConversion(success, {
    type: "participation",
    detail: { user: { email: "a@example.com" } },
  })
  assert.equal(duplicate.shouldFire, false)
})

test("an identified user payload counts as success only after an attempt", () => {
  assert.equal(isSuccessfulParticipation({ user: { email: "a@example.com" } }), true)
  assert.equal(isSuccessfulParticipation({}), false)
  assert.equal(isSuccessfulParticipation(null), false)
  const next = reduceConversion(reduceConversion(idle, { type: "attempt" }), {
    type: "participation",
    detail: { user: { email: "a@example.com" } },
  })
  assert.equal(next.shouldFire, true)
})

test("event id is the Complete Registration id", () => {
  assert.equal(X_COMPLETE_REGISTRATION_EVENT_ID, "tw-rc5et-13bu2y")
})

for (const surface of surfaces) {
  test(`${surface.name}: page load does not fire`, () => {
    const { window: hostWindow, calls } = createHost()
    hostWindow.dispatch(participation(SUCCESS))
    assertNotFired(calls)
  })

  test(`${surface.name}: a failed or expired submit does not fire`, () => {
    const { document: hostDocument, window: hostWindow, calls } = createHost()

    hostDocument.dispatch(widgetEvent(surface.attempt))
    hostWindow.dispatch(
      participation({
        errors: { email: "Participation failed because your data is invalid" },
      })
    )
    assertNotFired(calls)

    hostDocument.dispatch(widgetEvent(surface.attempt))
    hostWindow.dispatch(participation({ errors: {}, expired: true }))
    hostDocument.dispatch(widgetEvent(surface.attempt))
    hostWindow.dispatch(participation({ errors: {}, trialLimitReached: true }))
    assertNotFired(calls)
  })

  test(`${surface.name}: a mocked successful Viral Loops response fires once`, () => {
    const { document: hostDocument, window: hostWindow, calls } = createHost()

    hostDocument.dispatch(widgetEvent(surface.attempt))
    hostWindow.dispatch(participation(SUCCESS))
    // The widget emits a second participation event for the same signup.
    hostWindow.dispatch(participation(DUPLICATE_USER))
    assertFiredOnce(calls)
  })
}

test("a keypress that is not submit does not arm the listener", () => {
  const { document: hostDocument, window: hostWindow, calls } = createHost()
  hostDocument.dispatch(widgetEvent("other-key"))
  hostWindow.dispatch(participation(SUCCESS))
  assertNotFired(calls)
})

test("a submit outside the form widget does not fire", () => {
  const { document: hostDocument, window: hostWindow, calls } = createHost()
  hostDocument.dispatch(widgetEvent("outside"))
  hostWindow.dispatch(participation(SUCCESS))
  assertNotFired(calls)
})

test("the get access popup can sign up with Enter after a failed attempt", () => {
  const { document: hostDocument, window: hostWindow, calls } = createHost()

  hostDocument.dispatch(widgetEvent("enter"))
  hostWindow.dispatch(
    participation({ errors: { email: "Participation failed because your data is invalid" } })
  )
  assertNotFired(calls)

  hostDocument.dispatch(widgetEvent("enter"))
  hostWindow.dispatch(participation(SUCCESS))
  hostWindow.dispatch(participation(DUPLICATE_USER))
  assertFiredOnce(calls)
})

test("detaching the listener ignores a later success", () => {
  const { document: hostDocument, window: hostWindow, calls, detach } = createHost()
  detach()
  hostDocument.dispatch(widgetEvent("click"))
  hostWindow.dispatch(participation(SUCCESS))
  assertNotFired(calls)
})

const STORED_TOUCH = {
  utm_source: "perplexity",
  utm_medium: "directory",
  utm_campaign: "aeo",
  utm_term: null,
  utm_content: null,
  referrer: "https://www.perplexity.ai/",
  referrer_host: "www.perplexity.ai",
  landing_path: "/?utm_source=perplexity&utm_medium=directory&utm_campaign=aeo",
  twclid: null,
  gclid: null,
  timestamp: "2026-03-01T00:00:00.000Z",
  channel: "directory",
}

function attributionStorage(extra: Record<string, unknown> = {}) {
  const raw = JSON.stringify({
    ...extra,
    first: { ...STORED_TOUCH, ...((extra.first as object) ?? {}) },
    last: STORED_TOUCH,
  })
  return {
    getItem(key: string) {
      return key === ATTRIBUTION_STORAGE_KEY ? raw : null
    },
  }
}

test("a successful signup reports stored attribution once and omits email and phone", async () => {
  const beacons: Array<{ url: string; data: Blob }> = []
  const { document: hostDocument, window: hostWindow, calls } = createHost({
    localStorage: attributionStorage({
      email: "person@example.com",
      phone: "+15555550123",
      first: { email: "person@example.com", phone: "+15555550123" },
    }),
    navigator: {
      sendBeacon(url: string, data?: BodyInit | null) {
        beacons.push({ url, data: data as Blob })
        return true
      },
    },
  })

  hostDocument.dispatch(widgetEvent("submit"))
  hostWindow.dispatch(
    participation({
      user: { email: "person@example.com", phone: "+15555550123" },
    })
  )
  hostWindow.dispatch(participation(DUPLICATE_USER))

  assertFiredOnce(calls)
  assert.equal(beacons.length, 1)
  assert.equal(beacons[0].url, "/api/signup-attribution")
  const body = JSON.parse(await beacons[0].data.text())
  assert.deepEqual(Object.keys(body).sort(), ["first", "last"])
  assert.equal(body.first.utm_source, "perplexity")
  assert.equal(body.last.utm_campaign, "aeo")
  assert.equal(JSON.stringify(body).includes("person@example.com"), false)
  assert.equal(JSON.stringify(body).includes("+15555550123"), false)
  assert.equal(body.first.email, undefined)
  assert.equal(body.first.phone, undefined)
})

test("page load and a failed signup do not report attribution", () => {
  let beaconed = 0
  const { document: hostDocument, window: hostWindow, calls } = createHost({
    localStorage: attributionStorage(),
    navigator: {
      sendBeacon() {
        beaconed += 1
        return true
      },
    },
  })

  hostWindow.dispatch(participation(SUCCESS))
  hostDocument.dispatch(widgetEvent("click"))
  hostWindow.dispatch(
    participation({ errors: { email: "Participation failed because your data is invalid" } })
  )
  assertNotFired(calls)
  assert.equal(beaconed, 0)
})

test("the X event still fires once when attribution storage throws", () => {
  const sequence: string[] = []
  const { document: hostDocument, window: hostWindow, calls } = createHost({
    localStorage: {
      getItem() {
        sequence.push("read")
        throw new Error("storage blocked")
      },
    },
    navigator: {
      sendBeacon() {
        sequence.push("beacon")
        throw new Error("beacon failed")
      },
    },
    fetch() {
      sequence.push("fetch")
      throw new Error("fetch failed")
    },
  })
  const originalTwq = hostWindow.twq
  hostWindow.twq = (...args: unknown[]) => {
    sequence.push("x")
    originalTwq(...args)
  }

  hostDocument.dispatch(widgetEvent("click"))
  hostWindow.dispatch(participation(SUCCESS))
  hostWindow.dispatch(participation(DUPLICATE_USER))

  assertFiredOnce(calls)
  assert.deepEqual(sequence, ["x", "read"])
})

test("two listeners double-fire, so the site mounts one", () => {
  const documentEmitter = createEmitter()
  const windowEmitter = createEmitter()
  const calls: unknown[][] = []
  const host = {
    document: documentEmitter,
    window: Object.assign(windowEmitter, {
      twq: (...args: unknown[]) => {
        calls.push(args)
      },
    }),
  }
  const target = host as unknown as {
    window: Window & { twq?: (...args: unknown[]) => void }
    document: Document
  }
  attachWaitlistConversionTracking(target)
  attachWaitlistConversionTracking(target)

  documentEmitter.dispatch(widgetEvent("click"))
  windowEmitter.dispatch(participation(SUCCESS))
  assert.equal(calls.length, 2)
})
