"use client"

import { useEffect } from "react"
import { attachWaitlistConversionTracking } from "@/lib/waitlist-conversion"

/**
 * Renders nothing. On /register-interest, fires the X Complete Registration
 * event after the waitlist form is accepted, and not before.
 */
export function RegisterInterestConversion() {
  useEffect(
    () => attachWaitlistConversionTracking({ window, document }),
    []
  )
  return null
}
