import Link from "next/link"

import { ContentShell } from "@/components/content-shell"
import { pageMetadata } from "@/lib/page-metadata"
import { CANONICAL_COPY } from "@/lib/positioning"
import { ABOUT_DESCRIPTION, ABOUT_PATH, ABOUT_TITLE, REGISTER_INTEREST_PATH } from "@/lib/site"
import { webPageJson } from "@/lib/structured-data"

export const metadata = pageMetadata({
  title: ABOUT_TITLE,
  description: ABOUT_DESCRIPTION,
  path: ABOUT_PATH,
})

export default function AboutPage() {
  return (
    <ContentShell
      currentPath={ABOUT_PATH}
      jsonLd={webPageJson({
        name: ABOUT_TITLE,
        description: ABOUT_DESCRIPTION,
        path: ABOUT_PATH,
      })}
    >
      <h1>About ODDS/MATE</h1>

      <p>{CANONICAL_COPY}</p>

      <h2>What it does</h2>
      <ul>
        <li>Researches a game and finds the market from an iMessage thread.</li>
        <li>Shows a fair price against the market price, with the reasons.</li>
        <li>Sends whale, volume and price-move alerts by text.</li>
        <li>Places the trade when you reply go. You confirm every order.</li>
      </ul>

      <h2>What it is not</h2>
      <p>
        ODDS/MATE is not a sportsbook. Picks are analysis, not guarantees. If
        you cannot say why a price is wrong, the right move is to pass.
      </p>

      <h2>Get started</h2>
      <p>
        It is free to start. Sign up at{" "}
        <Link href={REGISTER_INTEREST_PATH}>/register-interest</Link>, then
        text ODDS/MATE in iMessage on iPhone, iPad or Mac. There is no separate
        app.
      </p>

      <h2>A note on similar names</h2>
      <p>
        ODDS/MATE at <Link href="/">oddsmate.ai</Link> is a product name. It is
        not the phrase &quot;odds, mate&quot;, and it is not affiliated with
        oddsmate.com.au, the OddsMate Firefox add-on, or the Oddsmate Tips
        Android app.
      </p>
    </ContentShell>
  )
}
