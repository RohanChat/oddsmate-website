import Link from "next/link"

import { cn } from "@/lib/utils"

export const siteNavLinks = [
  { href: "/ai-sports-trading-agent", label: "Agent" },
  { href: "/best-ai-sports-betting-tools", label: "Tools" },
  { href: "/guides/how-to-decide-what-to-bet-on", label: "How to bet" },
  { href: "/guides/whale-alerts-imessage", label: "Alerts" },
  { href: "/faq", label: "FAQ" },
] as const

export function SiteNavLinks({
  currentPath,
  className,
}: {
  currentPath?: string
  className?: string
}) {
  return (
    <div
      className={cn(
        "flex flex-wrap items-center justify-center gap-x-4 gap-y-1",
        className
      )}
    >
      {siteNavLinks.map((link) => {
        const active = currentPath === link.href
        return (
          <Link
            key={link.href}
            href={link.href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "whitespace-nowrap font-sans text-[0.62rem] uppercase tracking-[0.08em] transition-colors md:text-[0.75rem]",
              active
                ? "text-foreground underline decoration-[#9c84a3] decoration-2 underline-offset-[6px]"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            {link.label}
          </Link>
        )
      })}
    </div>
  )
}
