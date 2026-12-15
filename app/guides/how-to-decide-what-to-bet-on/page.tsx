import Link from "next/link"

import { ContentShell } from "@/components/content-shell"
import { FaqList } from "@/components/faq-list"
import { TextThread } from "@/components/text-thread"
import {
  decideExample,
  decideFaq,
  decideMistakes,
  decideSteps,
  DECIDE_SHORT_ANSWER,
} from "@/lib/decide-guide"
import { pageMetadata } from "@/lib/page-metadata"
import {
  AGENT_PATH,
  DECIDE_DESCRIPTION,
  DECIDE_H1,
  DECIDE_PATH,
  DECIDE_TITLE,
  TOOLS_PATH,
} from "@/lib/site"
import {
  breadcrumbNode,
  faqNode,
  graphJson,
  howToNode,
} from "@/lib/structured-data"

export const metadata = pageMetadata({
  title: DECIDE_TITLE,
  description: DECIDE_DESCRIPTION,
  path: DECIDE_PATH,
})

export default function HowToDecidePage() {
  const jsonLd = graphJson([
    howToNode({
      name: DECIDE_H1,
      description: DECIDE_DESCRIPTION,
      path: DECIDE_PATH,
      steps: decideSteps.map((step, index) => ({
        name: `Step ${index + 1}. ${step.name}`,
        text: step.text,
      })),
    }),
    faqNode(decideFaq, DECIDE_PATH),
    breadcrumbNode(DECIDE_PATH, [
      { name: "Home", path: "/" },
      { name: DECIDE_H1, path: DECIDE_PATH },
    ]),
  ])

  return (
    <ContentShell currentPath={DECIDE_PATH} jsonLd={jsonLd}>
      <p className="note">
        <Link href="/">Home</Link>
        {" / "}
        {DECIDE_H1}
      </p>
      <h1>{DECIDE_H1}</h1>
      <p>{DECIDE_SHORT_ANSWER}</p>

      {decideSteps.map((step, index) => (
        <section key={step.name} id={`step-${index + 1}`}>
          <h2>
            Step {index + 1}. {step.name}
          </h2>
          <p>{step.text}</p>
        </section>
      ))}

      <h2>What should I bet on tonight?</h2>
      <p>
        Here is the same process as a text thread. The prices are an example.
        The point is the gap you can explain, not the team name.
      </p>
      <TextThread lines={decideExample} />

      <h2>Common mistakes</h2>
      <ul>
        {decideMistakes.map((item) => (
          <li key={item.title}>
            <strong>{item.title}.</strong> {item.body}
          </li>
        ))}
      </ul>

      <p>
        ODDS/MATE runs this loop in iMessage and places the trade when you
        reply go. Read{" "}
        <Link href={AGENT_PATH}>how an AI sports trading agent works</Link>, or
        compare it with other tools in the{" "}
        <Link href={TOOLS_PATH}>2026 AI sports betting tools guide</Link>.
      </p>

      <h2>FAQ</h2>
      <FaqList items={decideFaq} />
    </ContentShell>
  )
}
