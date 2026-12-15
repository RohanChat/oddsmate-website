"use client"

import { useEffect } from "react"
import { captureAttribution } from "@/lib/attribution"

/**
 * Renders nothing. On the first load, stores first-touch and last-touch
 * visit attribution in localStorage. Later waitlist signups read that
 * record, including after internal links drop the query string. Mounted
 * once from the root layout.
 */
export function AttributionCapture() {
  useEffect(() => {
    captureAttribution(window)
  }, [])
  return null
}
