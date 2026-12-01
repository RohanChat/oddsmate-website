import { BackgroundEffects } from "@/components/background-effects"
import { WaitlistSection } from "@/components/waitlist-section"
import { RegisterInterestNav } from "@/components/register-interest-nav"
import { RegisterInterestConversion } from "@/components/register-interest-conversion"
import {
  REGISTER_INTEREST_DESCRIPTION,
  REGISTER_INTEREST_OG_IMAGE,
  REGISTER_INTEREST_PATH,
  REGISTER_INTEREST_TITLE,
  SITE_NAME,
  SITE_URL,
} from "@/lib/site"
import type { Metadata } from "next"

export const metadata: Metadata = {
  title: REGISTER_INTEREST_TITLE,
  description: REGISTER_INTEREST_DESCRIPTION,
  alternates: {
    canonical: REGISTER_INTEREST_PATH,
  },
  openGraph: {
    title: REGISTER_INTEREST_TITLE,
    description: REGISTER_INTEREST_DESCRIPTION,
    url: `${SITE_URL}${REGISTER_INTEREST_PATH}`,
    siteName: SITE_NAME,
    images: [
      {
        url: REGISTER_INTEREST_OG_IMAGE.url,
        width: REGISTER_INTEREST_OG_IMAGE.width,
        height: REGISTER_INTEREST_OG_IMAGE.height,
        alt: REGISTER_INTEREST_OG_IMAGE.alt,
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: REGISTER_INTEREST_TITLE,
    description: REGISTER_INTEREST_DESCRIPTION,
    images: [REGISTER_INTEREST_OG_IMAGE.url],
  },
}

export default function RegisterInterestPage() {
  return (
    <>
      <RegisterInterestConversion />
      <BackgroundEffects />
      <RegisterInterestNav />

      <div className="relative z-[1] mx-auto flex min-h-screen w-full max-w-[1200px] flex-col items-center px-10 pt-28 max-md:px-5 md:pt-32">
        <div className="w-full max-w-[640px] text-left text-[1.02rem] leading-relaxed text-muted-foreground">
          <p>
            ODDS/MATE is a conversational AI odds assistant that works in
            iMessage. You can ask it about prices and markets, and it compares
            odds across Polymarket, Kalshi, FanDuel, DraftKings and BetMGM. It
            can also send whale, volume and line-move alerts by text.
          </p>
          <p className="mt-4">
            ODDS/MATE is not a sportsbook, betting exchange or
            prediction-market venue, and it does not provide financial,
            investment or betting advice. This page is the early-access
            registration form for the product. The form below needs JavaScript.
            If you cannot use it, return to this page with JavaScript enabled,
            or start from{" "}
            <a
              href="https://www.oddsmate.ai"
              className="text-primary underline underline-offset-[3px] hover:text-foreground"
            >
              https://www.oddsmate.ai
            </a>
            .
          </p>
        </div>

        <noscript>
          <p className="mt-6 w-full max-w-[640px] text-left text-[0.95rem] leading-relaxed text-foreground">
            The form below needs JavaScript. If you cannot use it, return to
            this page with JavaScript enabled, or start from{" "}
            <a href="https://www.oddsmate.ai">https://www.oddsmate.ai</a>.
          </p>
        </noscript>

        <WaitlistSection titleTag="h1" className="w-full py-8 md:pb-12 md:pt-10" />

        <footer className="py-10 flex justify-center text-[0.8rem] text-muted-foreground">
          <div>&copy; 2026 ODDSMATE Inc. All rights reserved.</div>
        </footer>
      </div>
    </>
  )
}
