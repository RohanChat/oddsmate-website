import Link from "next/link"

import { ContentShell } from "@/components/content-shell"
import { pageMetadata } from "@/lib/page-metadata"
import {
  ABOUT_DESCRIPTION,
  ABOUT_PATH,
  ABOUT_TITLE,
} from "@/lib/site"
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

      <p>
        ODDS/MATE is a conversational AI odds assistant that works in iMessage.
        You can ask it about prices and markets, and it compares odds across
        Polymarket, Kalshi, FanDuel, DraftKings and BetMGM. It can also send
        whale, volume and line-move alerts by text.
      </p>

      <h2>What it does</h2>
      <ul>
        <li>Answers questions about odds and markets in an iMessage conversation.</li>
        <li>Places those prices next to one another across the venues listed below.</li>
        <li>
          Sends alerts by text when whale activity, volume or a line move meets
          the watch you have set.
        </li>
      </ul>

      <h2>Venues</h2>
      <p>
        The public site lists five venues: Polymarket, Kalshi, FanDuel,
        DraftKings and BetMGM. ODDS/MATE is not itself one of those venues.
      </p>

      <h2>What it is not</h2>
      <p>
        ODDS/MATE is not a sportsbook, a betting exchange or a prediction-market
        venue. It does not hold customer funds as a bookmaker or exchange, and
        it does not provide financial, investment or betting advice. If you
        place a trade or a bet, you do that with the venue itself, under that
        venue&apos;s rules and eligibility requirements.
      </p>

      <h2>Access</h2>
      <p>
        Early access is listed on the registration page at{" "}
        <Link href="/register-interest">/register-interest</Link>. Details of
        any current registration offer are published there.
      </p>

      <h2>A note on similar names</h2>
      <p>
        ODDS/MATE at <Link href="/">oddsmate.ai</Link> is not affiliated with
        oddsmate.com.au, which is a separate business.
      </p>
    </ContentShell>
  )
}
