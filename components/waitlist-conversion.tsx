"use client"

import { useEffect } from "react"
import { attachWaitlistConversionTracking } from "@/lib/waitlist-conversion"

/**
 * Renders nothing. Mounted once from the root layout so a successful Viral
 * Loops waitlist sign-up on any page fires the X Complete Registration event
 * once. Page loads and failed or expired submits do not.
 */
export function WaitlistConversion() {
  useEffect(
    () => attachWaitlistConversionTracking({ window, document }),
    []
  )
  return null
}
