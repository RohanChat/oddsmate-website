import { ContentShell } from "@/components/content-shell"
import { pageMetadata } from "@/lib/page-metadata"
import {
  IMESSAGE_GUIDE_DESCRIPTION,
  IMESSAGE_GUIDE_PATH,
  IMESSAGE_GUIDE_TITLE,
} from "@/lib/site"
import { webPageJson } from "@/lib/structured-data"

export const metadata = pageMetadata({
  title: IMESSAGE_GUIDE_TITLE,
  description: IMESSAGE_GUIDE_DESCRIPTION,
  path: IMESSAGE_GUIDE_PATH,
})

const columns = ["ODDS/MATE", "DOPE", "Predicts", "Linq"] as const

const rows: { label: string; cells: readonly string[] }[] = [
  {
    label: "Official site",
    cells: [
      "oddsmate.ai",
      "askdope.com / dope.markets",
      "predicts.chat",
      "linqapp.com",
    ],
  },
  {
    label: "How you use it",
    cells: [
      "Hosted product in iMessage. No separate app.",
      "Hosted product in iMessage, with an App Store listing",
      "Hosted product by text or voice; no app required to start",
      "You host the open-source example and connect API keys",
    ],
  },
  {
    label: "Conversational Q&A",
    cells: [
      "Yes. Research, a fair price and a pick in the thread.",
      "Yes, on the public site",
      "Yes, on the public site",
      "Yes, in the example agent's described flow",
    ],
  },
  {
    label: "Alerts by text",
    cells: [
      "Whale, volume and price-move alerts",
      "Watch requests by text, on the public site",
      "Alerts for new and moving markets, on the public site",
      "Not described as a hosted alerts service. The example is self-hosted.",
    ],
  },
  {
    label: "Trades by text, as described officially",
    cells: [
      "Yes. Reply go and ODDS/MATE places the trade. You confirm every order.",
      "Yes. The homepage shows a text conversation that places a trade on the user's own regulated exchange account.",
      "Yes, including an auto-trade flow on a self-custody wallet the user owns.",
      "Yes, in the self-hosted example, after you add your own API keys.",
    ],
  },
  {
    label: "What it is not",
    cells: [
      "Not a sportsbook. Picks are analysis, not guarantees.",
      "Does not operate an exchange, sportsbook, or gambling service, and is not a counterparty to trades (terms and App Store listing).",
      "Not financial advice, on its own FAQ",
      "Linq is a messaging API, not a hosted trading product",
    ],
  },
]

export default function WhaleAlertsImessagePage() {
  return (
    <ContentShell
      currentPath={IMESSAGE_GUIDE_PATH}
      wide
      jsonLd={webPageJson({
        name: IMESSAGE_GUIDE_TITLE,
        description: IMESSAGE_GUIDE_DESCRIPTION,
        path: IMESSAGE_GUIDE_PATH,
      })}
    >
      <h1>Whale alerts in iMessage</h1>

      <p className="note">
        Competitor descriptions reflect what each public site said as of 7
        December 2026, with venue names removed on 15 December 2026. The
        ODDS/MATE column describes the product as of 15 December 2026. Features
        change. Check each official site before you rely on a detail.
      </p>

      <p>
        A whale alert is a text when a large trade hits. A volume alert is a
        text when activity spikes. A price-move alert is a text when the number
        jumps. ODDS/MATE sends all three in iMessage, then you can ask why and
        reply go if you want the trade placed. This page compares that with
        three other text tools people ask about: DOPE, Predicts, and Linq. It
        is a factual comparison, not a ranking.
      </p>

      <h2>ODDS/MATE</h2>
      <p>
        Official site: <a href="https://www.oddsmate.ai">https://www.oddsmate.ai</a>
      </p>
      <p>
        ODDS/MATE is an AI sports trading agent in iMessage. It researches the
        game, explains the fair price against the market, gives a pick with
        the reasons, and sends whale, volume and price-move alerts. Reply go
        and it places the trade. You confirm every order. It is not a
        sportsbook, and picks are analysis, not guarantees.
      </p>

      <h2>DOPE</h2>
      <p>
        Official sites: <a href="https://askdope.com">https://askdope.com</a> and{" "}
        <a href="https://dope.markets">https://dope.markets</a>
      </p>
      <p>
        DOPE is a personal AI for prediction markets, used over iMessage. An
        app is also listed in the App Store. Its public site presents
        conversational answers, a daily briefing, and watches you can text. It
        describes placing a trade from a text conversation on the user&apos;s
        own regulated exchange account.
      </p>

      <h2>Predicts</h2>
      <p>
        Official site: <a href="https://predicts.chat">https://predicts.chat</a>
      </p>
      <p>
        Predicts is used by text or voice, with no separate app required to
        start. Its public site says you can search markets, see live prices,
        set alerts for new and moving markets, and trade from the same thread.
        Auto Trade is described as running on a self-custody wallet the user
        owns. Search, prices and alerts are described as available without
        trading.
      </p>

      <h2>Linq</h2>
      <p>
        Official product: <a href="https://linqapp.com">https://linqapp.com</a>.
        Linq is a messaging API for iMessage, RCS, SMS and voice.
      </p>
      <p>
        Linq also publishes a self-hosted example agent. You clone a repository
        and add API keys, then the example describes searching markets, placing
        trades and tracking a portfolio by text. That is a different model from
        texting a hosted product such as ODDS/MATE, DOPE or Predicts.
      </p>

      <h2 id="comparison">Side-by-side</h2>
      <div className="comparison-cards">
        {columns.map((column, index) => (
          <section key={column} className="comparison-card">
            <h3>{column}</h3>
            <dl>
              {rows.map((row) => (
                <div key={row.label}>
                  <dt>{row.label}</dt>
                  <dd>{row.cells[index]}</dd>
                </div>
              ))}
            </dl>
          </section>
        ))}
      </div>
      <div className="table-wrap">
        <table aria-labelledby="comparison">
          <thead>
            <tr>
              <th scope="col">
                <span className="sr-only">Feature</span>
              </th>
              {columns.map((column) => (
                <th key={column} scope="col">
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.label}>
                <th scope="row">{row.label}</th>
                {row.cells.map((cell, index) => (
                  <td key={`${row.label}-${index}`}>{cell}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </ContentShell>
  )
}
