import assert from "node:assert/strict"
import { afterEach, beforeEach, describe, test } from "node:test"
import {
  ATTRIBUTION_BODY_MAX,
  ATTRIBUTION_SHORT_MAX,
  ATTRIBUTION_WEBHOOK_TIMEOUT_MS,
  postSignupAttribution,
} from "../../../lib/attribution.ts"
import { POST } from "./route.ts"

const CHROME =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.6099.0 Safari/537.36"

const originalLog = console.log
const originalFetch = globalThis.fetch
const originalTimeout = AbortSignal.timeout
const originalWebhook = process.env.ATTRIBUTION_WEBHOOK_URL

function touch(overrides: Record<string, unknown> = {}) {
  return {
    utm_source: "perplexity",
    utm_medium: "directory",
    utm_campaign: "aeo",
    utm_term: "odds",
    utm_content: "link",
    referrer: "https://www.perplexity.ai/search?q=oddsmate",
    referrer_host: "www.perplexity.ai",
    landing_path: "/?utm_source=perplexity&utm_medium=directory&utm_campaign=aeo",
    twclid: null,
    gclid: null,
    timestamp: "2026-03-01T00:00:00.000Z",
    channel: "directory",
    ...overrides,
  }
}

function requestFor(body: unknown, userAgent?: string) {
  const headers = new Headers({ "content-type": "application/json" })
  if (userAgent) headers.set("user-agent", userAgent)
  return new Request("https://www.oddsmate.ai/api/signup-attribution", {
    method: "POST",
    headers,
    body: typeof body === "string" ? body : JSON.stringify(body),
  })
}

describe("POST /api/signup-attribution", { concurrency: false }, () => {
  let lines: string[]
  let fetchCalls: Array<{ url: string; init: RequestInit }>
  let timeoutMs: number | null

  beforeEach(() => {
    lines = []
    fetchCalls = []
    timeoutMs = null
    delete process.env.ATTRIBUTION_WEBHOOK_URL
    console.log = (...args: unknown[]) => {
      lines.push(args.map((arg) => String(arg)).join(" "))
    }
    globalThis.fetch = (async (input: RequestInfo | URL, init?: RequestInit) => {
      fetchCalls.push({ url: String(input), init: init ?? {} })
      return new Response("ok", { status: 200 })
    }) as typeof fetch
    AbortSignal.timeout = ((ms: number) => {
      timeoutMs = ms
      return originalTimeout(ms)
    }) as typeof AbortSignal.timeout
  })

  afterEach(() => {
    console.log = originalLog
    globalThis.fetch = originalFetch
    AbortSignal.timeout = originalTimeout
    if (originalWebhook === undefined) delete process.env.ATTRIBUTION_WEBHOOK_URL
    else process.env.ATTRIBUTION_WEBHOOK_URL = originalWebhook
  })

  test("returns 204 and logs one sanitized line", async () => {
    const response = await POST(
      requestFor(
        {
          email: "person@example.com",
          phone: "+15555550123",
          user: { email: "person@example.com" },
          first: { ...touch(), email: "person@example.com", phone: "+15555550123" },
          last: touch({ utm_source: "  newsletter  ", channel: "Direct" }),
        },
        CHROME
      )
    )

    assert.equal(response.status, 204)
    assert.equal(await response.text(), "")
    const payload = loggedPayload(lines)
    assert.equal(payload.first.utm_source, "perplexity")
    assert.equal(payload.first.channel, "directory")
    assert.equal(payload.last.utm_source, "newsletter")
    assert.equal(payload.last.channel, "direct")
    assert.equal(payload.first.email, undefined)
    assert.equal(payload.email, undefined)
    assert.equal(payload.phone, undefined)
    assert.equal(payload.user, undefined)
    assert.equal(JSON.stringify(payload).includes("person@example.com"), false)
    assert.equal(JSON.stringify(payload).includes("+15555550123"), false)
    assert.equal(JSON.stringify(payload).includes("120.0.6099"), false)
    assert.equal(payload.user_agent_family, "chrome")
    assert.equal(Number.isNaN(Date.parse(payload.server_timestamp)), false)
    assert.equal(fetchCalls.length, 0)
  })

  test("trims, caps, and drops invalid touches", async () => {
    const response = await postSignupAttribution(
      requestFor({
        first: touch({
          utm_source: `  ${"s".repeat(ATTRIBUTION_SHORT_MAX + 25)}  `,
          utm_campaign: "per\nplexity",
          referrer_host: "HTTPS://ChatGPT.com/path",
          gclid: 42,
        }),
        last: touch({ channel: "newsletter", timestamp: "yesterday" }),
      }),
      { now: new Date("2026-04-02T03:04:05.000Z") }
    )

    assert.equal(response.status, 204)
    const payload = loggedPayload(lines)
    assert.equal(payload.first.utm_source.length, ATTRIBUTION_SHORT_MAX)
    assert.equal(payload.first.utm_campaign, "perplexity")
    assert.equal(payload.first.referrer_host, null)
    assert.equal(payload.first.gclid, null)
    assert.equal(payload.last, null)
    assert.equal(payload.server_timestamp, "2026-04-02T03:04:05.000Z")
    assert.equal(payload.user_agent_family, "unknown")
  })

  test("invalid, empty, and oversized bodies still return 204 and log once", async () => {
    for (const body of ["not-json", "", "null", "[]", "42", " ".repeat(ATTRIBUTION_BODY_MAX + 1)]) {
      lines = []
      const response = await POST(requestFor(body))
      assert.equal(response.status, 204)
      const payload = loggedPayload(lines)
      assert.equal(payload.first, null)
      assert.equal(payload.last, null)
      assert.equal(typeof payload.server_timestamp, "string")
    }
  })

  test("forwards JSON to ATTRIBUTION_WEBHOOK_URL with a short timeout", async () => {
    process.env.ATTRIBUTION_WEBHOOK_URL =
      "https://script.google.com/macros/s/DEPLOYMENT/exec?token=super-secret"
    const before = Date.now()
    const response = await POST(requestFor({ first: touch(), last: touch() }, CHROME))
    const after = Date.now()

    assert.equal(response.status, 204)
    const payload = loggedPayload(lines)
    assert.equal(JSON.stringify(payload).includes("super-secret"), false)
    assert.equal(fetchCalls.length, 1)
    assert.equal(
      fetchCalls[0].url,
      "https://script.google.com/macros/s/DEPLOYMENT/exec?token=super-secret"
    )
    assert.equal(fetchCalls[0].init.method, "POST")
    assert.equal(fetchCalls[0].init.redirect, "follow")
    assert.ok(fetchCalls[0].init.signal instanceof AbortSignal)
    assert.equal(timeoutMs, ATTRIBUTION_WEBHOOK_TIMEOUT_MS)
    assert.ok(ATTRIBUTION_WEBHOOK_TIMEOUT_MS <= 3000)
    const forwarded = JSON.parse(String(fetchCalls[0].init.body))
    assert.deepEqual(forwarded, payload)
    const stamp = Date.parse(payload.server_timestamp)
    assert.ok(stamp >= before - 1000 && stamp <= after + 1000)
    assert.equal(payload.user_agent_family, "chrome")
  })

  test("ignores missing, blank, and non-http webhook URLs", async () => {
    for (const webhook of [undefined, "", "   ", "javascript:alert(1)", "ftp://example.com/hook", "not a url"]) {
      fetchCalls = []
      lines = []
      if (webhook === undefined) delete process.env.ATTRIBUTION_WEBHOOK_URL
      else process.env.ATTRIBUTION_WEBHOOK_URL = webhook
      const response = await POST(requestFor({ first: touch(), last: touch() }))
      assert.equal(response.status, 204)
      assert.equal(fetchCalls.length, 0)
      assert.equal(lines.length, 1)
    }
  })

  test("a webhook failure still returns 204 and keeps a single log line", async () => {
    process.env.ATTRIBUTION_WEBHOOK_URL = "https://example.com/attribution"
    globalThis.fetch = (async () => {
      throw new Error("network down")
    }) as typeof fetch

    const response = await POST(requestFor({ first: touch(), last: touch() }))
    assert.equal(response.status, 204)
    assert.equal(await response.text(), "")
    const payload = loggedPayload(lines)
    assert.equal(payload.first.utm_campaign, "aeo")
    assert.equal(payload.last.channel, "directory")
  })

  test("classifies a googlebot user agent as bot", async () => {
    const response = await POST(
      requestFor(
        { first: touch(), last: touch() },
        "Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)"
      )
    )
    assert.equal(response.status, 204)
    assert.equal(loggedPayload(lines).user_agent_family, "bot")
  })
})

function loggedPayload(logged: string[]) {
  assert.equal(logged.length, 1)
  assert.equal(logged[0].startsWith("[signup-attribution] "), true)
  assert.equal(logged[0].includes("\n"), false)
  return JSON.parse(logged[0].slice("[signup-attribution] ".length))
}
