import { postSignupAttribution } from "@/lib/attribution"

/**
 * Fire-and-forget signup attribution. Validates the stored first-touch and
 * last-touch record, logs one `[signup-attribution]` line, and POSTs the
 * sanitized JSON to ATTRIBUTION_WEBHOOK_URL when that variable is set
 * (for example a Google Apps Script web app that appends a Sheet row).
 * Always returns 204. Email and phone are not accepted.
 */
export function POST(request: Request) {
  return postSignupAttribution(request)
}
