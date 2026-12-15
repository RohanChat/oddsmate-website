import Link from "next/link"

import { ContentShell } from "@/components/content-shell"
import { FaqList } from "@/components/faq-list"
import {
  comparisonFaq,
  comparisonTools,
  howToChoose,
  PRICE_COLUMN,
  TOOLS_DISCLOSURE,
  TOOLS_ORDER_NOTE,
  TOOLS_QUICK_ANSWER,
} from "@/lib/comparison"
import { pageMetadata } from "@/lib/page-metadata"
import { PRICE_CHECKED_LABEL } from "@/lib/positioning"
import {
  AGENT_PATH,
  DECIDE_PATH,
  TOOLS_DESCRIPTION,
  TOOLS_H1,
  TOOLS_PATH,
  TOOLS_TITLE,
} from "@/lib/site"
import { articleNode, faqNode, graphJson, itemListNode } from "@/lib/structured-data"

export const metadata = pageMetadata({
  title: TOOLS_TITLE,
  description: TOOLS_DESCRIPTION,
  path: TOOLS_PATH,
})

function toolSlug(name: string) {
  return name.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")
}

export default function BestAiSportsBettingToolsPage() {
  const jsonLd = graphJson([
    articleNode({
      headline: TOOLS_H1,
      description: TOOLS_DESCRIPTION,
      path: TOOLS_PATH,
    }),
    itemListNode(
      TOOLS_PATH,
      comparisonTools.map((tool) => ({ name: tool.name, url: tool.url }))
    ),
    faqNode(comparisonFaq, TOOLS_PATH),
  ])

  return (
    <ContentShell currentPath={TOOLS_PATH} wide jsonLd={jsonLd}>
      <h1>{TOOLS_H1}</h1>

      <p className="note">{TOOLS_DISCLOSURE}</p>
      <p>{TOOLS_QUICK_ANSWER}</p>
      <p>
        Prices below were checked on {PRICE_CHECKED_LABEL}. They change, and
        some pages vary by region. Open the linked page before you pay.{" "}
        {TOOLS_ORDER_NOTE}
      </p>

      <h2 id="comparison">Comparison</h2>
      <div className="comparison-cards">
        {comparisonTools.map((tool) => (
          <section key={tool.name} className="comparison-card">
            <h3>{tool.name}</h3>
            <dl>
              <div>
                <dt>Best for</dt>
                <dd>{tool.bestFor}</dd>
              </div>
              <div>
                <dt>What it does</dt>
                <dd>{tool.whatItDoes}</dd>
              </div>
              <div>
                <dt>Where you use it</dt>
                <dd>{tool.where}</dd>
              </div>
              <div>
                <dt>{PRICE_COLUMN}</dt>
                <dd>
                  <a href={tool.priceHref}>{tool.price}</a>
                </dd>
              </div>
              <div>
                <dt>Places trades for you?</dt>
                <dd>{tool.placesTrades}</dd>
              </div>
            </dl>
          </section>
        ))}
      </div>
      <div className="table-wrap">
        <table aria-labelledby="comparison">
          <thead>
            <tr>
              <th scope="col">Tool</th>
              <th scope="col">Best for</th>
              <th scope="col">What it does</th>
              <th scope="col">Where you use it</th>
              <th scope="col">{PRICE_COLUMN}</th>
              <th scope="col">Places trades for you?</th>
            </tr>
          </thead>
          <tbody>
            {comparisonTools.map((tool) => (
              <tr key={tool.name}>
                <th scope="row">
                  <a href={tool.url}>{tool.name}</a>
                </th>
                <td>{tool.bestFor}</td>
                <td>{tool.whatItDoes}</td>
                <td>{tool.where}</td>
                <td>
                  <a href={tool.priceHref}>{tool.price}</a>
                </td>
                <td>{tool.placesTrades}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {comparisonTools.map((tool) => (
        <section key={tool.name} id={toolSlug(tool.name)}>
          <h3>{tool.name}</h3>
          <p>{tool.blurb}</p>
        </section>
      ))}

      <h2>How to choose</h2>
      <p>Match the tool to the decision you are actually making.</p>
      <ul>
        {howToChoose.map((item) => (
          <li key={item.title}>
            <strong>{item.title}.</strong> {item.body}
          </li>
        ))}
      </ul>

      <h2>What AI betting tools can&apos;t do</h2>
      <p>
        None of these tools can guarantee a winner. A fair price can lose, and
        a bad price can cash. If a page promises profit, ignore the promise and
        read the method. Track your own record, including the closing price,
        over a sample long enough to mean something. ODDS/MATE shows the work
        and places the trade only after you reply go. It does not remove the
        risk.
      </p>
      <p>
        If you want the decision process before the tool, read{" "}
        <Link href={DECIDE_PATH}>how to decide what to bet on</Link>. If you
        want the category defined, read{" "}
        <Link href={AGENT_PATH}>what an AI sports trading agent is</Link>.
      </p>

      <h2>FAQ</h2>
      <FaqList items={comparisonFaq} />
    </ContentShell>
  )
}
