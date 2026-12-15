import Link from "next/link"

import { faqSlug, faqTeaserQuestions } from "@/lib/faq"
import { howItWorks, WHO_ITS_FOR } from "@/lib/positioning"
import { FAQ_PATH, TOOLS_PATH } from "@/lib/site"

export function HowItWorks() {
  return (
    <section className="py-16 max-md:py-10" aria-labelledby="how-it-works">
      <h2
        id="how-it-works"
        className="text-[clamp(1.8rem,4vw,3rem)] font-bold tracking-[-1.5px] text-foreground"
      >
        How it works
      </h2>
      <ol className="mt-8 grid gap-4 md:grid-cols-3">
        {howItWorks.map((step) => (
          <li
            key={step.step}
            className="rounded-2xl p-5"
            style={{
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.08)",
            }}
          >
            <div className="text-[0.85rem] font-semibold uppercase tracking-[0.14em] text-primary">
              {step.step}
            </div>
            <h3 className="mt-2 text-[1.15rem] font-semibold text-foreground">
              {step.title}
            </h3>
            <p className="mt-2 text-[0.95rem] leading-relaxed text-muted-foreground">
              {step.body}
            </p>
          </li>
        ))}
      </ol>
    </section>
  )
}

export function HomeCloser() {
  return (
    <>
      <section className="py-8" aria-labelledby="who-its-for">
        <h2
          id="who-its-for"
          className="text-[clamp(1.8rem,4vw,3rem)] font-bold tracking-[-1.5px] text-foreground"
        >
          Who it&apos;s for
        </h2>
        <p className="mt-4 max-w-[640px] text-[1.05rem] leading-relaxed text-muted-foreground">
          {WHO_ITS_FOR}
        </p>
      </section>

      <section className="py-8" aria-labelledby="compare">
        <h2
          id="compare"
          className="text-[clamp(1.8rem,4vw,3rem)] font-bold tracking-[-1.5px] text-foreground"
        >
          Compare
        </h2>
        <p className="mt-4 max-w-[640px] text-[1.05rem] leading-relaxed text-muted-foreground">
          There is no single best AI betting tool.{" "}
          <Link
            href={TOOLS_PATH}
            className="text-primary underline underline-offset-[3px]"
          >
            See the best AI sports betting tools in 2026
          </Link>
          , compared by the job each one actually does.
        </p>
      </section>

      <section className="py-8 pb-4" aria-labelledby="faq-teaser">
        <h2
          id="faq-teaser"
          className="text-[clamp(1.8rem,4vw,3rem)] font-bold tracking-[-1.5px] text-foreground"
        >
          Questions
        </h2>
        <ul className="mt-4 max-w-[640px] space-y-3 text-[1.05rem]">
          {faqTeaserQuestions.map((question) => (
            <li key={question}>
              <Link
                href={`${FAQ_PATH}#${faqSlug(question)}`}
                className="text-primary underline underline-offset-[3px]"
              >
                {question}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
