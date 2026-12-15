import Image from "next/image"
import Link from "next/link"

import { BackgroundEffects } from "@/components/background-effects"
import { SiteFooter } from "@/components/site-footer"
import { SiteNavLinks } from "@/components/site-nav-links"
import { CTA_LABEL } from "@/lib/positioning"
import { REGISTER_INTEREST_PATH } from "@/lib/site"
import { cn } from "@/lib/utils"

const navStyle = {
  padding: "10px clamp(16px, 4vw, 40px)",
  background: "rgba(255,255,255,0.04)",
  backdropFilter: "blur(40px) saturate(1.4)",
  WebkitBackdropFilter: "blur(40px) saturate(1.4)",
  borderBottom: "1px solid rgba(255,255,255,0.08)",
  boxShadow:
    "0 4px 30px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.06)",
} as const

export function ContentShell({
  currentPath,
  wide = false,
  jsonLd,
  children,
}: {
  currentPath: string
  wide?: boolean
  jsonLd?: string
  children: React.ReactNode
}) {
  return (
    <>
      {jsonLd ? (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLd }}
        />
      ) : null}
      <BackgroundEffects />
      <nav
        aria-label="Primary"
        className="fixed top-0 left-0 right-0 z-[200] flex flex-wrap items-center justify-between gap-y-2"
        style={navStyle}
      >
        <Link href="/" className="flex-shrink-0">
          <Image
            src="/images/oddsmate-logo.png"
            alt="ODDS/MATE - Go Home"
            width={420}
            height={230}
            priority
            className="hidden h-10 w-[180px] object-contain brightness-[0.92] md:block"
          />
          <Image
            src="/images/oddsmate-icon.png"
            alt="ODDS/MATE - Go Home"
            width={48}
            height={48}
            priority
            className="h-12 w-12 object-contain brightness-[0.92] md:hidden"
          />
        </Link>

        <SiteNavLinks
          currentPath={currentPath}
          className="order-3 w-full md:order-none md:w-auto md:flex-1 md:justify-end md:px-6"
        />

        <Link
          href={REGISTER_INTEREST_PATH}
          className={cn(
            "whitespace-nowrap rounded-full border border-primary/50 bg-primary/20 font-sans text-[0.65rem] font-bold uppercase tracking-[0.06em] text-foreground transition-all duration-300",
            "px-3.5 py-1.5 hover:border-primary/60 hover:bg-primary/30 hover:shadow-[0_0_24px_rgba(156,132,163,0.35)]",
            "md:px-7 md:py-2.5 md:text-[0.85rem]"
          )}
        >
          {CTA_LABEL}
        </Link>
      </nav>

      <main
        className={cn(
          "relative z-[1] mx-auto w-full px-6 pb-4 pt-32 max-md:px-4 max-md:pt-36",
          wide ? "max-w-[1120px]" : "max-w-[760px]"
        )}
      >
        <article className="content-page">{children}</article>
      </main>

      <SiteFooter />
    </>
  )
}
