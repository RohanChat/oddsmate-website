import { sendSignupAttribution } from "./attribution"

export const VIRAL_LOOPS_CAMPAIGN_ID = "ArwbyWM6Vu8sn8nmtKOoxV1swp4"

export const X_COMPLETE_REGISTRATION_EVENT_ID = "tw-rc5et-13bu2y"

export const X_PIXEL_ID = "rc5et"

const PARTICIPATION_EVENT = `VL:${VIRAL_LOOPS_CAMPAIGN_ID}:participation`

export type Twq = (
  command: "event" | "config",
  id: string,
  params?: Record<string, unknown>
) => void

export type ConversionState = {
  pending: boolean
  fired: boolean
}

/**
 * A Viral Loops participation payload is a successful registration only when
 * the widget accepted it. HTTP failures, expired campaigns and trial limits
 * are dispatched on the same event name and must not count.
 */
export function isSuccessfulParticipation(detail: unknown): boolean {
  if (!detail || typeof detail !== "object") return false
  const record = detail as Record<string, unknown>
  if (record.expired === true || record.trialLimitReached === true) return false

  const errors = record.errors
  if (errors && typeof errors === "object" && !Array.isArray(errors)) {
    return Object.keys(errors).length === 0
  }

  return typeof record.user === "object" && record.user !== null
}

export function isFormWidgetSubmitAttempt(event: Event): boolean {
  if (!eventPathHas(event, (element) => element.tagName === "FORM-WIDGET")) {
    return false
  }

  if (event.type === "click") {
    return eventPathHas(event, (element) =>
      element.classList.contains("participation-submit")
    )
  }

  if (event.type === "submit") return true

  if (event.type === "keydown" && (event as KeyboardEvent).key === "Enter") {
    return eventPathHas(
      event,
      (element) =>
        element.tagName === "INPUT" ||
        element.tagName === "TEXTAREA" ||
        element.tagName === "FORM" ||
        element.tagName === "BUTTON"
    )
  }

  return false
}

export function reduceConversion(
  state: ConversionState,
  event: { type: "attempt" } | { type: "participation"; detail: unknown }
): ConversionState & { shouldFire: boolean } {
  if (state.fired) return { ...state, shouldFire: false }

  if (event.type === "attempt") {
    return { pending: true, fired: false, shouldFire: false }
  }

  if (!state.pending || !isSuccessfulParticipation(event.detail)) {
    return {
      pending: false,
      fired: false,
      shouldFire: false,
    }
  }

  return { pending: false, fired: true, shouldFire: true }
}

export function trackCompleteRegistration(twq: Twq | undefined) {
  twq?.("event", X_COMPLETE_REGISTRATION_EVENT_ID, {})
}

/**
 * Listens for a real submit on the Viral Loops form widget, then fires the
 * X Complete Registration event only after that submit is accepted.
 * Page load (including a returning visitor already on the thank-you state)
 * and failed submits do not fire. A successful signup also reports stored
 * attribution; a failure there cannot block or repeat the X event.
 */
export function attachWaitlistConversionTracking(target: {
  window: Window & { twq?: Twq }
  document: Document
}) {
  let state: ConversionState = { pending: false, fired: false }

  const onAttempt = (event: Event) => {
    if (!isFormWidgetSubmitAttempt(event)) return
    state = reduceConversion(state, { type: "attempt" })
  }

  const onParticipation = (event: Event) => {
    const detail = (event as CustomEvent).detail
    const next = reduceConversion(state, { type: "participation", detail })
    state = { pending: next.pending, fired: next.fired }
    if (!next.shouldFire) return
    trackCompleteRegistration(target.window.twq)
    try {
      sendSignupAttribution(target.window)
    } catch {
      // Attribution is fire-and-forget. It must not affect the X event.
    }
  }

  target.document.addEventListener("click", onAttempt, true)
  target.document.addEventListener("keydown", onAttempt, true)
  target.document.addEventListener("submit", onAttempt, true)
  target.window.addEventListener(PARTICIPATION_EVENT, onParticipation)

  return () => {
    target.document.removeEventListener("click", onAttempt, true)
    target.document.removeEventListener("keydown", onAttempt, true)
    target.document.removeEventListener("submit", onAttempt, true)
    target.window.removeEventListener(PARTICIPATION_EVENT, onParticipation)
  }
}

function eventPathHas(event: Event, match: (element: Element) => boolean) {
  return event.composedPath().some((node) => node instanceof Element && match(node))
}
