import Link from "next/link"

import { ContentShell } from "@/components/content-shell"
import { FaqList } from "@/components/faq-list"
import {
  agentAudience,
  agentComparison,
  agentControls,
  agentFaq,
  agentSteps,
  AGENT_DEFINITION,
} from "@/lib/agent-explainer"
import { pageMetadata } from "@/lib/page-metadata"
import {
  AGENT_DESCRIPTION,
  AGENT_H1,
  AGENT_PATH,
  AGENT_TITLE,
  DECIDE_PATH,
  REGISTER_INTEREST_PATH,
  TOOLS_PATH,
} from "@/lib/site"
import {
  articleNode,
  faqNode,
  graphJson,
  softwareApplicationReference,
} from "@/lib/structured-data"

export const metadata = pageMetadata({
  title: AGENT_TITLE,
  description: AGENT_DESCRIPTION,
  path: AGENT_PATH,
})

export default function AiSportsTradingAgentPage() {
  const jsonLd = graphJson([
    articleNode({
      headline: AGENT_H1,
      description: AGENT_DESCRIPTION,
      path: AGENT_PATH,
    }),
    faqNode(agentFaq, AGENT_PATH),
    softwareApplicationReference(),
  ])

  return (
    <ContentShell currentPath={AGENT_PATH} wide jsonLd={jsonLd}>
      <h1>{AGENT_H1}</h1>
      <p>{AGENT_DEFINITION}</p>

      <h2 id="versus">Agent vs picks app vs chatbot</h2>
      <div className="comparison-cards">
        {agentComparison.columns.map((column, index) => (
          <section key={column} className="comparison-card">
            <h3>{column}</h3>
            <dl>
              {agentComparison.rows.map((row) => (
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
        <table aria-labelledby="versus">
          <thead>
            <tr>
              <th scope="col">
                <span className="sr-only">Question</span>
              </th>
              {agentComparison.columns.map((column) => (
                <th key={column} scope="col">
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {agentComparison.rows.map((row) => (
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

      <h2>How ODDS/MATE works</h2>
      <p>
        Five moves, each one a text. You can stop after any of them.
      </p>
      {agentSteps.map((step) => (
        <section key={step.name}>
          <h3>{step.name}</h3>
          <div
            className="my-4 max-w-[440px] rounded-2xl p-4"
            style={{
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.08)",
            }}
          >
            <p>{step.prompt}</p>
            <p>{step.reply}</p>
          </div>
        </section>
      ))}

      <h2>What you control</h2>
      <ul>
        {agentControls.map((line) => (
          <li key={line}>{line}</li>
        ))}
      </ul>

      <h2>Who it&apos;s for</h2>
      <p>{agentAudience}</p>
      <p>
        <Link href={REGISTER_INTEREST_PATH}>Get started</Link> for free, then
        text it in iMessage. The{" "}
        <Link href={DECIDE_PATH}>five-step betting guide</Link> is the decision
        the agent is walking. The{" "}
        <Link href={TOOLS_PATH}>2026 tools comparison</Link> says where a
        different product is the better fit.
      </p>

      <h2>FAQ</h2>
      <FaqList items={agentFaq} />
    </ContentShell>
  )
}
