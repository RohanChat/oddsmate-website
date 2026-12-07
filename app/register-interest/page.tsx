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

      <div className="relative z-[1] flex min-h-screen flex-col items-center justify-center w-full max-w-[1200px] mx-auto px-10 max-md:px-5 pt-16">
        <WaitlistSection titleTag="h1" />

        <footer className="py-10 flex justify-center text-[0.8rem] text-muted-foreground">
          <div>&copy; 2026 ODDSMATE Inc. All rights reserved.</div>
        </footer>
      </div>
    </>
  )
}
