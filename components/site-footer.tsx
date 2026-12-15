import { FOOTER_NOTE } from "@/lib/positioning"

export function SiteFooter() {
  return (
    <footer className="relative z-[1] py-10 text-center text-[0.8rem] text-muted-foreground">
      <p>{FOOTER_NOTE}</p>
      <p className="mt-2">&copy; 2026 ODDSMATE Inc. All rights reserved.</p>
    </footer>
  )
}
