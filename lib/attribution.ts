export const ATTRIBUTION_STORAGE_KEY = "oddsmate.attribution"

export const SIGNUP_ATTRIBUTION_PATH = "/api/signup-attribution"

export const ATTRIBUTION_SHORT_MAX = 200

export const ATTRIBUTION_URL_MAX = 1000

export const ATTRIBUTION_BODY_MAX = 20_000

/** Keep the webhook call short so a slow endpoint cannot hold the request open. */
export const ATTRIBUTION_WEBHOOK_TIMEOUT_MS = 2500

export const ATTRIBUTION_CHANNELS = [
  "ai",
  "x",
  "search",
  "directory",
  "other",
  "direct",
] as const

export type AttributionChannel = (typeof ATTRIBUTION_CHANNELS)[number]

export type AttributionTouch = {
  utm_source: string | null
  utm_medium: string | null
  utm_campaign: string | null
  utm_term: string | null
  utm_content: string | null
  referrer: string | null
  referrer_host: string | null
  landing_path: string | null
  twclid: string | null
  gclid: string | null
  timestamp: string
  channel: AttributionChannel
}

export type AttributionRecord = {
  first: AttributionTouch
  last: AttributionTouch
}

export type SignupAttributionPayload = {
  first: AttributionTouch | null
  last: AttributionTouch | null
  server_timestamp: string
  user_agent_family: string
}

export type AttributionSource = {
  localStorage: Pick<Storage, "getItem" | "setItem">
  location: Pick<Location, "pathname" | "search" | "hostname">
  document: { referrer: string }
}

export type AttributionReporter = {
  localStorage?: Pick<Storage, "getItem">
  navigator?: {
    sendBeacon?: (url: string, data?: BodyInit | null) => boolean
  }
  fetch?: (input: RequestInfo | URL, init?: RequestInit) => Promise<Response>
}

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

const X_HOSTS = ["x.com", "t.co", "twitter.com"]

const SEARCH_PREFIXES = ["google.", "bing.", "duckduckgo.", "yahoo."]

/**
 * Directory is explicit (utm_medium=directory) and wins over the referrer.
 * AI is checked before search so gemini.google.com and bard.google.com are
 * not classified as Google search. A same-site referrer is direct.
 */
export function classifyChannel(input: {
  utmMedium: string | null
  referrerHost: string | null
  currentHost?: string | null
}): AttributionChannel {
  if ((input.utmMedium ?? "").trim().toLowerCase() === "directory") {
    return "directory"
  }

  const host = normalizeHost(input.referrerHost)
  if (!host) return "direct"
  if (input.currentHost && normalizeHost(input.currentHost) === host) {
    return "direct"
  }
  if (AI_HOSTS.some((candidate) => hostMatches(host, candidate))) return "ai"
  if (X_HOSTS.some((candidate) => hostMatches(host, candidate))) return "x"
  if (isSearchHost(host)) return "search"
  return "other"
}

/**
 * Records the landing visit. First-touch is written once. Last-touch updates
 * only when this visit has its own acquisition signal (UTM, click id, or an
 * external referrer). Internal navigations, including /faq and guide links
 * that drop the query string, leave the stored record alone.
 */
export function captureAttribution(
  source: AttributionSource,
  now: Date = new Date()
): AttributionRecord | null {
  try {
    const storage = source.localStorage
    if (!storage) return null
    const touch = buildAttributionTouch(source, now)
    const stored = readAttribution(storage)
    const next = mergeAttribution(stored, touch, source.location.hostname || "")
    if (!stored || JSON.stringify(stored) !== JSON.stringify(next)) {
      storage.setItem(ATTRIBUTION_STORAGE_KEY, JSON.stringify(next))
    }
    return next
  } catch {
    return null
  }
}

export function readAttribution(
  storage: Pick<Storage, "getItem"> | null | undefined
): AttributionRecord | null {
  if (!storage) return null
  let raw: string | null
  try {
    raw = storage.getItem(ATTRIBUTION_STORAGE_KEY)
  } catch {
    return null
  }
  if (!raw) return null

  let parsed: unknown
  try {
    parsed = JSON.parse(raw)
  } catch {
    return null
  }

  const sanitized = sanitizeAttributionBody(parsed)
  if (!sanitized.first) return null
  return {
    first: sanitized.first,
    last: sanitized.last ?? sanitized.first,
  }
}

/**
 * Posts the stored record after a successful signup. Contact fields are
 * never included. Uses sendBeacon, then fetch keepalive. Never throws.
 */
export function sendSignupAttribution(source: AttributionReporter): void {
  try {
    const record = readAttribution(source.localStorage)
    if (!record) return
    const body = JSON.stringify({ first: record.first, last: record.last })

    if (deliverWithBeacon(source, body)) return

    const fetchImpl = source.fetch
    if (typeof fetchImpl !== "function") return
    void Promise.resolve(
      fetchImpl(SIGNUP_ATTRIBUTION_PATH, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body,
        keepalive: true,
      })
    ).catch(() => {})
  } catch {
    // Signup and the X event must succeed even when attribution cannot be sent.
  }
}

export function sanitizeAttributionBody(body: unknown): {
  first: AttributionTouch | null
  last: AttributionTouch | null
} {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return { first: null, last: null }
  }
  const record = body as Record<string, unknown>
  return {
    first: sanitizeTouch(record.first),
    last: sanitizeTouch(record.last),
  }
}

export function userAgentFamily(userAgent: string | null | undefined): string {
  if (!userAgent || !userAgent.trim()) return "unknown"
  const ua = userAgent.toLowerCase()
  if (
    ua.includes("bot") ||
    ua.includes("spider") ||
    ua.includes("crawler") ||
    ua.includes("slurp")
  ) {
    return "bot"
  }
  if (ua.includes("edg/") || ua.includes("edge/")) return "edge"
  if (ua.includes("opr/") || ua.includes("opera")) return "opera"
  if (ua.includes("fxios") || ua.includes("firefox")) return "firefox"
  if (ua.includes("crios") || ua.includes("chrome") || ua.includes("chromium")) {
    return "chrome"
  }
  if (ua.includes("safari")) return "safari"
  if (ua.includes("iphone") || ua.includes("ipad")) return "ios"
  if (ua.includes("android")) return "android"
  return "other"
}

export function readWebhookUrl(value: string | null | undefined): string | null {
  if (!value) return null
  const trimmed = value.trim()
  if (!trimmed) return null
  try {
    const url = new URL(trimmed)
    if (url.protocol !== "https:" && url.protocol !== "http:") return null
    return url.toString()
  } catch {
    return null
  }
}

export type SignupAttributionOptions = {
  now?: Date
  fetchImpl?: typeof fetch
  webhookUrl?: string | null
  timeoutMs?: number
}

/**
 * Validates the browser payload, logs one structured line, and forwards it
 * when ATTRIBUTION_WEBHOOK_URL is set. Always resolves to a 204 response.
 */
export async function postSignupAttribution(
  request: Request,
  options: SignupAttributionOptions = {}
): Promise<Response> {
  try {
    const now = options.now ?? new Date()
    const payload = await buildSignupPayload(request, now)
    logSignupAttribution(payload)
    try {
      await forwardSignupAttribution(payload, options)
    } catch {
      // A webhook failure stays in the log line above.
    }
  } catch {
    logSignupAttribution({
      first: null,
      last: null,
      server_timestamp: new Date().toISOString(),
      user_agent_family: "unknown",
    })
  }

  return new Response(null, { status: 204 })
}

function logSignupAttribution(payload: SignupAttributionPayload) {
  try {
    console.log(`[signup-attribution] ${JSON.stringify(payload)}`)
  } catch {
    // Logging must not change the response.
  }
}

function buildAttributionTouch(source: AttributionSource, now: Date): AttributionTouch {
  const search = source.location?.search || ""
  const params = new URLSearchParams(search)
  const referrer = source.document?.referrer || ""
  const referrerHost = hostnameOf(referrer)
  const utmMedium = params.get("utm_medium")

  return (
    sanitizeTouch({
      utm_source: params.get("utm_source"),
      utm_medium: utmMedium,
      utm_campaign: params.get("utm_campaign"),
      utm_term: params.get("utm_term"),
      utm_content: params.get("utm_content"),
      referrer,
      referrer_host: referrerHost,
      landing_path: landingPath(source.location),
      twclid: params.get("twclid"),
      gclid: params.get("gclid"),
      timestamp: now.toISOString(),
      channel: classifyChannel({
        utmMedium,
        referrerHost,
        currentHost: source.location?.hostname ?? "",
      }),
    }) ?? {
      utm_source: null,
      utm_medium: null,
      utm_campaign: null,
      utm_term: null,
      utm_content: null,
      referrer: null,
      referrer_host: null,
      landing_path: landingPath(source.location),
      twclid: null,
      gclid: null,
      timestamp: now.toISOString(),
      channel: "direct" as const,
    }
  )
}

function mergeAttribution(
  stored: AttributionRecord | null,
  touch: AttributionTouch,
  currentHost: string
): AttributionRecord {
  if (!stored) return { first: touch, last: touch }
  if (!hasAcquisitionSignal(touch, currentHost)) return stored
  return { first: stored.first, last: touch }
}

function hasAcquisitionSignal(touch: AttributionTouch, currentHost: string): boolean {
  if (
    touch.utm_source ||
    touch.utm_medium ||
    touch.utm_campaign ||
    touch.utm_term ||
    touch.utm_content ||
    touch.twclid ||
    touch.gclid
  ) {
    return true
  }
  if (!touch.referrer_host) return false
  return normalizeHost(touch.referrer_host) !== normalizeHost(currentHost)
}

function sanitizeTouch(value: unknown): AttributionTouch | null {
  if (!value || typeof value !== "object" || Array.isArray(value)) return null
  const record = value as Record<string, unknown>
  const channel = sanitizeChannel(record.channel)
  const timestamp = sanitizeTimestamp(record.timestamp)
  if (!channel || !timestamp) return null

  return {
    utm_source: sanitizeString(record.utm_source, ATTRIBUTION_SHORT_MAX),
    utm_medium: sanitizeString(record.utm_medium, ATTRIBUTION_SHORT_MAX),
    utm_campaign: sanitizeString(record.utm_campaign, ATTRIBUTION_SHORT_MAX),
    utm_term: sanitizeString(record.utm_term, ATTRIBUTION_SHORT_MAX),
    utm_content: sanitizeString(record.utm_content, ATTRIBUTION_SHORT_MAX),
    referrer: sanitizeString(record.referrer, ATTRIBUTION_URL_MAX),
    referrer_host: sanitizeHost(record.referrer_host),
    landing_path: sanitizeString(record.landing_path, ATTRIBUTION_URL_MAX),
    twclid: sanitizeString(record.twclid, ATTRIBUTION_SHORT_MAX),
    gclid: sanitizeString(record.gclid, ATTRIBUTION_SHORT_MAX),
    timestamp,
    channel,
  }
}

function sanitizeString(value: unknown, max: number): string | null {
  if (typeof value !== "string") return null
  const cleaned = value.replace(/[\u0000-\u001F\u007F]/g, "").trim()
  if (!cleaned) return null
  return cleaned.slice(0, max)
}

function sanitizeHost(value: unknown): string | null {
  const text = sanitizeString(value, 253)
  if (!text) return null
  const host = text.toLowerCase()
  if (!/^[a-z0-9.-]+$/.test(host)) return null
  return host
}

function sanitizeChannel(value: unknown): AttributionChannel | null {
  const text = sanitizeString(value, 40)
  if (!text) return null
  const lower = text.toLowerCase()
  return ATTRIBUTION_CHANNELS.includes(lower as AttributionChannel)
    ? (lower as AttributionChannel)
    : null
}

function sanitizeTimestamp(value: unknown): string | null {
  const text = sanitizeString(value, 40)
  if (!text) return null
  const parsed = Date.parse(text)
  if (!Number.isFinite(parsed)) return null
  return new Date(parsed).toISOString()
}

function landingPath(
  location: Pick<Location, "pathname" | "search"> | undefined
): string {
  const path = location?.pathname || "/"
  const search = location?.search || ""
  return `${path}${search}`
}

function hostnameOf(referrer: string): string | null {
  const value = referrer.trim().slice(0, ATTRIBUTION_URL_MAX)
  if (!value) return null
  try {
    const host = new URL(value).hostname.toLowerCase()
    return host || null
  } catch {
    return null
  }
}

function normalizeHost(host: string | null | undefined): string {
  if (!host) return ""
  let value = host.trim().toLowerCase()
  if (value.endsWith(".")) value = value.slice(0, -1)
  if (value.startsWith("www.")) value = value.slice(4)
  return value
}

function hostMatches(host: string, candidate: string): boolean {
  const normalized = normalizeHost(host)
  const root = normalizeHost(candidate)
  if (!normalized || !root) return false
  return normalized === root || normalized.endsWith(`.${root}`)
}

function isSearchHost(host: string): boolean {
  const normalized = normalizeHost(host)
  if (!normalized) return false
  return SEARCH_PREFIXES.some(
    (prefix) => normalized.startsWith(prefix) || normalized.includes(`.${prefix}`)
  )
}

function deliverWithBeacon(source: AttributionReporter, body: string): boolean {
  const beacon = source.navigator?.sendBeacon
  if (typeof beacon !== "function") return false
  try {
    const blob = new Blob([body], { type: "application/json" })
    return beacon.call(source.navigator, SIGNUP_ATTRIBUTION_PATH, blob) === true
  } catch {
    return false
  }
}

async function buildSignupPayload(
  request: Request,
  now: Date
): Promise<SignupAttributionPayload> {
  let body: unknown = null
  try {
    const text = await request.text()
    if (text.trim() && text.length <= ATTRIBUTION_BODY_MAX) {
      body = JSON.parse(text)
    }
  } catch {
    body = null
  }

  const sanitized = sanitizeAttributionBody(body)
  let family = "unknown"
  try {
    family = userAgentFamily(request.headers.get("user-agent"))
  } catch {
    family = "unknown"
  }

  return {
    first: sanitized.first,
    last: sanitized.last,
    server_timestamp: now.toISOString(),
    user_agent_family: family,
  }
}

async function forwardSignupAttribution(
  payload: SignupAttributionPayload,
  options: SignupAttributionOptions
) {
  const webhook =
    options.webhookUrl === undefined
      ? readWebhookUrl(process.env.ATTRIBUTION_WEBHOOK_URL)
      : readWebhookUrl(options.webhookUrl)
  if (!webhook) return

  const fetchImpl = options.fetchImpl ?? fetch
  const timeoutMs = options.timeoutMs ?? ATTRIBUTION_WEBHOOK_TIMEOUT_MS
  // Follow redirects. Apps Script web apps answer the POST with a 302 to a
  // one-time URL; the script has already received the JSON body.
  const response = await fetchImpl(webhook, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(payload),
    redirect: "follow",
    signal: AbortSignal.timeout(timeoutMs),
  })
  await response.body?.cancel().catch(() => {})
}
