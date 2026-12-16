import assert from "node:assert/strict"
import test from "node:test"
import {
  ATTRIBUTION_SHORT_MAX,
  ATTRIBUTION_STORAGE_KEY,
  SIGNUP_ATTRIBUTION_PATH,
  type AttributionRecord,
  captureAttribution,
  classifyChannel,
  sendSignupAttribution,
  userAgentFamily,
} from "./attribution.ts"

const AI_HOSTS = [
  "chatgpt.com",
  "chat.openai.com",
  "perplexity.ai",
  "gemini.google.com",
  "bard.google.com",
  "claude.ai",
  "grok.com",
  "x.ai",
  "copilot.microsoft.com",
  "you.com",
  "phind.com",
  "meta.ai",
  "poe.com",
]

const SEARCH_HOSTS = [
  "google.com",
  "www.google.com",
  "google.co.uk",
  "news.google.com",
  "bing.com",
  "www.bing.com",
  "duckduckgo.com",
  "yahoo.com",
  "yahoo.co.uk",
  "search.yahoo.com",
  "uk.search.yahoo.com",
]

function memoryStorage(initial?: string) {
  const values = new Map<string, string>()
  if (initial) values.set(ATTRIBUTION_STORAGE_KEY, initial)
  let writes = 0
  return {
    get writes() {
      return writes
    },
    getItem(key: string) {
      return values.get(key) ?? null
    },
    setItem(key: string, value: string) {
      writes += 1
      values.set(key, value)
    },
    read(): AttributionRecord | null {
      const raw = values.get(ATTRIBUTION_STORAGE_KEY)
      return raw ? (JSON.parse(raw) as AttributionRecord) : null
    },
  }
}

function visit(
  storage: ReturnType<typeof memoryStorage>,
  input: {
    pathname?: string
    search?: string
    hostname?: string
    referrer?: string
    now: string
  }
) {
  return captureAttribution(
    {
      localStorage: storage,
      location: {
        pathname: input.pathname ?? "/",
        search: input.search ?? "",
        hostname: input.hostname ?? "www.oddsmate.ai",
      },
      document: { referrer: input.referrer ?? "" },
    },
    new Date(input.now)
  )
}

test("directory medium wins over an AI or search referrer", () => {
  assert.equal(
    classifyChannel({ utmMedium: "directory", referrerHost: "chatgpt.com" }),
    "directory"
  )
  assert.equal(
    classifyChannel({ utmMedium: " Directory ", referrerHost: "www.google.com" }),
    "directory"
  )
  assert.equal(
    classifyChannel({ utmMedium: "directory-plus", referrerHost: null }),
    "direct"
  )
})

for (const host of AI_HOSTS) {
  test(`channel ai: ${host}`, () => {
    assert.equal(classifyChannel({ utmMedium: null, referrerHost: host }), "ai")
    assert.equal(
      classifyChannel({ utmMedium: null, referrerHost: `www.${host}` }),
      "ai"
    )
  })
}

test("gemini and bard are ai, not search", () => {
  assert.equal(
    classifyChannel({ utmMedium: null, referrerHost: "gemini.google.com" }),
    "ai"
  )
  assert.equal(
    classifyChannel({ utmMedium: null, referrerHost: "bard.google.com" }),
    "ai"
  )
})

test("x.ai is ai and x.com is x", () => {
  assert.equal(classifyChannel({ utmMedium: null, referrerHost: "x.ai" }), "ai")
  assert.equal(classifyChannel({ utmMedium: null, referrerHost: "x.com" }), "x")
  assert.equal(classifyChannel({ utmMedium: null, referrerHost: "t.co" }), "x")
  assert.equal(classifyChannel({ utmMedium: null, referrerHost: "twitter.com" }), "x")
  assert.equal(
    classifyChannel({ utmMedium: null, referrerHost: "mobile.twitter.com" }),
    "x"
  )
})

for (const host of SEARCH_HOSTS) {
  test(`channel search: ${host}`, () => {
    assert.equal(classifyChannel({ utmMedium: null, referrerHost: host }), "search")
  })
}

test("unknown, lookalike, and same-site referrers", () => {
  for (const host of ["example.com", "openai.com", "youtube.com", "meta.com", "notgoogle.com", "microsoft.com"]) {
    assert.equal(classifyChannel({ utmMedium: null, referrerHost: host }), "other")
  }
  assert.equal(classifyChannel({ utmMedium: null, referrerHost: null }), "direct")
  assert.equal(classifyChannel({ utmMedium: null, referrerHost: "" }), "direct")
  assert.equal(classifyChannel({ utmMedium: "email", referrerHost: null }), "direct")
  assert.equal(
    classifyChannel({
      utmMedium: null,
      referrerHost: "oddsmate.ai",
      currentHost: "www.oddsmate.ai",
    }),
    "direct"
  )
})

test("user agent family is a coarse browser name", () => {
  const chrome =
    "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36"
  const edge = `${chrome} Edg/120.0.0.0`
  const opera = `${chrome} OPR/106.0.0.0`
  const firefox =
    "Mozilla/5.0 (Macintosh; Intel Mac OS X 10.15; rv:121.0) Gecko/20100101 Firefox/121.0"
  const safari =
    "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Safari/605.1.15"
  const chromeIos =
    "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) CriOS/120.0.6099.119 Mobile/15E148 Safari/604.1"
  const androidChrome =
    "Mozilla/5.0 (Linux; Android 14; Pixel 7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Mobile Safari/537.36"

  assert.equal(userAgentFamily(chrome), "chrome")
  assert.equal(userAgentFamily(edge), "edge")
  assert.equal(userAgentFamily(opera), "opera")
  assert.equal(userAgentFamily(firefox), "firefox")
  assert.equal(userAgentFamily(safari), "safari")
  assert.equal(userAgentFamily(chromeIos), "chrome")
  assert.equal(userAgentFamily(androidChrome), "chrome")
  assert.equal(
    userAgentFamily("Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)"),
    "bot"
  )
  assert.equal(userAgentFamily("curl/8.0.0"), "other")
  assert.equal(userAgentFamily(""), "unknown")
  assert.equal(userAgentFamily(null), "unknown")
})

test("first visit stores the directory UTM scheme as first and last touch", () => {
  const storage = memoryStorage()
  const record = visit(storage, {
    search: "?utm_source=perplexity&utm_medium=directory&utm_campaign=aeo&utm_term=odds&utm_content=link&gclid=g123&twclid=t123",
    referrer: "https://www.perplexity.ai/search?q=oddsmate",
    now: "2026-03-01T00:00:00.000Z",
  })

  assert.ok(record)
  assert.equal(storage.writes, 1)
  assert.equal(record.first.channel, "directory")
  assert.equal(record.first.utm_source, "perplexity")
  assert.equal(record.first.utm_medium, "directory")
  assert.equal(record.first.utm_campaign, "aeo")
  assert.equal(record.first.utm_term, "odds")
  assert.equal(record.first.utm_content, "link")
  assert.equal(record.first.gclid, "g123")
  assert.equal(record.first.twclid, "t123")
  assert.equal(record.first.referrer, "https://www.perplexity.ai/search?q=oddsmate")
  assert.equal(record.first.referrer_host, "www.perplexity.ai")
  assert.equal(
    record.first.landing_path,
    "/?utm_source=perplexity&utm_medium=directory&utm_campaign=aeo&utm_term=odds&utm_content=link&gclid=g123&twclid=t123"
  )
  assert.equal(record.first.timestamp, "2026-03-01T00:00:00.000Z")
  assert.deepEqual(record.last, record.first)
  assert.deepEqual(storage.read(), record)
})

test("first-touch survives internal navigation that drops the query string", () => {
  const storage = memoryStorage()
  const landing = visit(storage, {
    pathname: "/faq",
    search: "?utm_source=perplexity&utm_medium=directory&utm_campaign=aeo",
    referrer: "https://www.perplexity.ai/",
    now: "2026-03-01T00:00:00.000Z",
  })
  const register = visit(storage, {
    pathname: "/register-interest",
    search: "",
    referrer: "https://oddsmate.ai/faq",
    now: "2026-03-02T00:00:00.000Z",
  })
  const guide = visit(storage, {
    pathname: "/guides/whale-alerts-imessage",
    referrer: "https://www.oddsmate.ai/register-interest",
    now: "2026-03-02T00:05:00.000Z",
  })

  assert.deepEqual(register, landing)
  assert.deepEqual(guide, landing)
  assert.equal(storage.writes, 1)
  assert.equal(storage.read()?.first.utm_campaign, "aeo")
  assert.equal(storage.read()?.first.landing_path?.startsWith("/faq?"), true)
  assert.equal(storage.read()?.last.utm_source, "perplexity")
})

test("a later acquisition updates last-touch and does not overwrite first-touch", () => {
  const storage = memoryStorage()
  visit(storage, {
    search: "?utm_source=perplexity&utm_medium=directory&utm_campaign=aeo",
    referrer: "https://www.perplexity.ai/",
    now: "2026-03-01T00:00:00.000Z",
  })
  visit(storage, {
    pathname: "/register-interest",
    referrer: "https://www.oddsmate.ai/faq",
    now: "2026-03-02T00:00:00.000Z",
  })
  const updated = visit(storage, {
    search: "?utm_source=newsletter&utm_medium=email",
    referrer: "",
    now: "2026-03-03T00:00:00.000Z",
  })
  const fromChat = visit(storage, {
    pathname: "/",
    referrer: "https://chatgpt.com/c/abc",
    now: "2026-03-04T00:00:00.000Z",
  })

  assert.equal(updated?.first.utm_source, "perplexity")
  assert.equal(updated?.first.timestamp, "2026-03-01T00:00:00.000Z")
  assert.equal(updated?.last.utm_source, "newsletter")
  assert.equal(updated?.last.channel, "direct")
  assert.equal(updated?.last.timestamp, "2026-03-03T00:00:00.000Z")
  assert.equal(fromChat?.first.utm_campaign, "aeo")
  assert.equal(fromChat?.last.channel, "ai")
  assert.equal(fromChat?.last.referrer_host, "chatgpt.com")
  assert.equal(fromChat?.last.landing_path, "/")
  assert.equal(storage.writes, 3)
})

test("a direct return does not erase a stored campaign", () => {
  const storage = memoryStorage()
  const landing = visit(storage, {
    search: "?gclid=click-1&twclid=tw-1",
    now: "2026-03-01T00:00:00.000Z",
  })
  const again = visit(storage, {
    pathname: "/register-interest",
    now: "2026-03-05T00:00:00.000Z",
  })

  assert.equal(landing?.first.channel, "direct")
  assert.equal(landing?.first.gclid, "click-1")
  assert.equal(landing?.first.twclid, "tw-1")
  assert.deepEqual(again, landing)
  assert.equal(storage.writes, 1)
})

test("capture trims, decodes, and caps attribution fields", () => {
  const storage = memoryStorage()
  const long = "s".repeat(ATTRIBUTION_SHORT_MAX + 40)
  const record = visit(storage, {
    search: `?utm_source=%20${long}%20&utm_medium=directory&utm_campaign=per%0Aplexity`,
    referrer: "https://www.ChatGPT.com/path",
    now: "2026-03-01T00:00:00.000Z",
  })

  assert.equal(record?.first.utm_source?.length, ATTRIBUTION_SHORT_MAX)
  assert.equal(record?.first.utm_source?.startsWith("s"), true)
  assert.equal(record?.first.utm_campaign, "perplexity")
  assert.equal(record?.first.channel, "directory")
  assert.equal(record?.first.referrer_host, "www.chatgpt.com")
})

test("corrupt storage is replaced and storage errors do not throw", () => {
  const storage = memoryStorage("{")
  const record = visit(storage, {
    referrer: "https://claude.ai/",
    now: "2026-03-01T00:00:00.000Z",
  })
  assert.equal(record?.first.channel, "ai")
  assert.equal(storage.writes, 1)

  assert.equal(
    captureAttribution({
      localStorage: {
        getItem() {
          return null
        },
        setItem() {
          throw new Error("quota")
        },
      },
      location: { pathname: "/", search: "", hostname: "www.oddsmate.ai" },
      document: { referrer: "" },
    }),
    null
  )

  assert.doesNotThrow(() => {
    sendSignupAttribution({
      localStorage: {
        getItem() {
          throw new Error("blocked")
        },
      },
      navigator: {
        sendBeacon() {
          throw new Error("beacon")
        },
      },
    })
  })
})

test("send uses sendBeacon once and does not also fetch", async () => {
  const storage = memoryStorage()
  const saved = visit(storage, {
    search: "?utm_source=perplexity&utm_medium=directory&utm_campaign=aeo",
    referrer: "https://www.perplexity.ai/",
    now: "2026-03-01T00:00:00.000Z",
  })
  assert.ok(saved)
  storage.setItem(
    ATTRIBUTION_STORAGE_KEY,
    JSON.stringify({
      email: "person@example.com",
      phone: "+15555550123",
      first: { ...saved.first, email: "person@example.com" },
      last: saved.last,
    })
  )

  const beacons: Array<{ url: string; data: Blob }> = []
  let fetched = false
  sendSignupAttribution({
    localStorage: storage,
    navigator: {
      sendBeacon(url, data) {
        beacons.push({ url, data: data as Blob })
        return true
      },
    },
    fetch: async () => {
      fetched = true
      return new Response(null, { status: 204 })
    },
  })

  assert.equal(beacons.length, 1)
  assert.equal(fetched, false)
  assert.equal(beacons[0].url, SIGNUP_ATTRIBUTION_PATH)
  assert.equal(beacons[0].data.type, "application/json")
  const body = JSON.parse(await beacons[0].data.text())
  assert.deepEqual(Object.keys(body).sort(), ["first", "last"])
  assert.equal(body.first.utm_campaign, "aeo")
  assert.equal(JSON.stringify(body).includes("person@example.com"), false)
  assert.equal(JSON.stringify(body).includes("+15555550123"), false)
})

test("send falls back to fetch keepalive when sendBeacon is missing, false, or throws", async () => {
  const storage = memoryStorage()
  visit(storage, {
    referrer: "https://t.co/abc",
    now: "2026-03-01T00:00:00.000Z",
  })

  async function captureFetch(
    beacon: AttributionBeacon | undefined
  ) {
    const calls: Array<{ url: string; init: RequestInit }> = []
    sendSignupAttribution({
      localStorage: storage,
      navigator: beacon ? { sendBeacon: beacon } : {},
      fetch: async (url, init) => {
        calls.push({ url: String(url), init: init ?? {} })
        return new Response(null, { status: 204 })
      },
    })
    return calls
  }

  for (const beacon of [undefined, (() => false) as AttributionBeacon, (() => {
    throw new Error("beacon down")
  }) as AttributionBeacon]) {
    const calls = await captureFetch(beacon)
    assert.equal(calls.length, 1)
    assert.equal(calls[0].url, SIGNUP_ATTRIBUTION_PATH)
    assert.equal(calls[0].init.method, "POST")
    assert.equal(calls[0].init.keepalive, true)
    const headers = calls[0].init.headers as Record<string, string>
    assert.equal(headers["content-type"], "application/json")
    const body = JSON.parse(String(calls[0].init.body))
    assert.equal(body.first.channel, "x")
    assert.equal(body.first.referrer_host, "t.co")
  }
})

test("send does nothing when nothing has been stored", () => {
  let called = false
  sendSignupAttribution({
    localStorage: { getItem: () => null },
    navigator: {
      sendBeacon() {
        called = true
        return true
      },
    },
    fetch: async () => {
      called = true
      return new Response(null, { status: 204 })
    },
  })
  assert.equal(called, false)
})

type AttributionBeacon = (url: string, data?: BodyInit | null) => boolean
