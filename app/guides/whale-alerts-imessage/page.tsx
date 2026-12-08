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

const columns = [
  "ODDS/MATE",
  "DOPE",
  "Predicts",
  "Linq (Kai example)",
] as const

const rows: { label: string; cells: readonly string[] }[] = [
  {
    label: "Official site",
    cells: [
      "oddsmate.ai",
      "askdope.com / dope.markets",
      "predicts.chat",
      "linqapp.com (agent example and GitHub repo)",
    ],
  },
  {
    label: "How you use it",
    cells: [
      "Hosted product in iMessage",
      "Hosted product in iMessage, with an App Store listing",
      "Hosted product by text or voice; no app required to start",
      "You host the open-source agent and connect API keys",
    ],
  },
  {
    label: "Conversational Q&A",
    cells: [
      "Yes, on the public site",
      "Yes, on the public site",
      "Yes, on the public site",
      "Yes, in the example agent's described flow",
    ],
  },
  {
    label: "Alerts by text",
    cells: [
      "Whale, volume and line-move alerts, on the public site",
      "Watch requests by text, on the public site",
      "Alerts for new and moving markets, on the public site",
      "Not described as a hosted alerts service; the example is a self-hosted trading agent",
    ],
  },
  {
    label: "Venues named on the official site",
    cells: [
      "Polymarket, Kalshi, FanDuel, DraftKings, BetMGM",
      "Kalshi. US sportsbooks: Not stated on the official site.",
      "Trades described on Polymarket; search and alerts on the markets Predicts tracks",
      "Kalshi, in the official example",
    ],
  },
  {
    label: "In-chat trading, as described officially",
    cells: [
      "In-chat trading is coming soon and is not yet available",
      "Yes. The homepage shows a text conversation that places a Kalshi trade. Terms: you authorize orders from within DOPE on your own CFTC-regulated exchange account.",
      "Yes, including Auto Trade on a self-custody wallet, on Polymarket",
      "Yes, in the self-hosted Kalshi example",
    ],
  },
  {
    label: "What it is not",
    cells: [
      "Not a sportsbook or exchange",
      "Does not operate an exchange, sportsbook, or gambling service, and is not a counterparty to trades (terms and App Store listing).",
      "Not financial advice, on its own FAQ",
      "Linq is a messaging API, not a prediction-market venue",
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
      <h1>Prediction market alerts on iMessage</h1>

      <p className="note">
        This page describes what each product&apos;s public website said as of
        7 December 2026. Features change. Check each official site before you
        rely on a detail.
      </p>

      <p>
        Several tools now let you ask about prediction markets, or receive
        alerts, by text rather than in a dashboard. This page compares
        ODDS/MATE with three products that often appear in the same
        conversations: DOPE, Predicts, and Linq&apos;s Kalshi example agent. It
        is a factual comparison, not a ranking, and it is not financial advice.
      </p>

      <h2>ODDS/MATE</h2>
      <p>
        Official site:{" "}
        <a href="https://www.oddsmate.ai">https://www.oddsmate.ai</a>
      </p>
      <p>
        ODDS/MATE is a conversational AI odds assistant that works in iMessage.
        It compares odds across Polymarket, Kalshi, FanDuel, DraftKings and
        BetMGM, and it can send whale, volume and line-move alerts by text. The
        public site describes an assistant and alerting product. It is not a
        sportsbook or an exchange, and in-chat trading is coming soon and not
        yet available.
      </p>

      <h2>DOPE</h2>
      <p>
        Official sites: <a href="https://askdope.com">https://askdope.com</a>{" "}
        and <a href="https://dope.markets">https://dope.markets</a>
      </p>
      <p>
        DOPE is a personal AI for prediction markets, used over iMessage (an
        &quot;Ask DOPE&quot; app is also listed in the App Store). Its public
        site presents conversational answers grounded in prediction-market
        prices, a daily briefing, and the ability to text DOPE about markets
        you want to watch. The official site names Kalshi; US sportsbooks are
        not stated on the official site; and it describes placing a trade from
        a text conversation on the user&apos;s own CFTC-regulated exchange
        account.
      </p>

      <h2>Predicts</h2>
      <p>
        Official site:{" "}
        <a href="https://predicts.chat">https://predicts.chat</a>
      </p>
      <p>
        Predicts is used by text or voice, with no separate app or account
        required to start. Its public site says you can search prediction
        markets, see live odds, set alerts for new and moving markets, and
        trade on Polymarket from the same thread. Auto Trade is described as
        running on a self-custody wallet the user owns, with trades executed on
        Polymarket subject to that venue&apos;s access rules. Search, odds and
        alerts are described as available without trading.
      </p>

      <h2>Linq (Kai, the Kalshi agent)</h2>
      <p>
        Official product: <a href="https://linqapp.com">https://linqapp.com</a>{" "}
        — Linq is a messaging API for iMessage, RCS, SMS and voice.
      </p>
      <p>
        Kalshi example:{" "}
        <a href="https://linqapp.com/s/example-apps/kalshi-agent">
          https://linqapp.com/s/example-apps/kalshi-agent
        </a>
      </p>
      <p>
        Source:{" "}
        <a href="https://github.com/linq-team/kalshi-agent">
          https://github.com/linq-team/kalshi-agent
        </a>
      </p>
      <p>
        Linq itself is infrastructure, not a hosted consumer alerts app.
        &quot;Kai&quot; is an open-source Kalshi trading agent built on Linq.
        The official example describes searching markets, placing trades and
        tracking a portfolio by text, after you clone the repository and add
        Linq, model and Kalshi API keys. That is a different model from texting
        a hosted product such as ODDS/MATE, DOPE or Predicts.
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
