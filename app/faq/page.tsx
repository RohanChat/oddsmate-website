import { ContentShell } from "@/components/content-shell"
import { LinkedText } from "@/components/linked-text"
import { faqItems } from "@/lib/faq"
import { pageMetadata } from "@/lib/page-metadata"
import { FAQ_DESCRIPTION, FAQ_PATH, FAQ_TITLE } from "@/lib/site"
import { faqPageJson } from "@/lib/structured-data"

export const metadata = pageMetadata({
  title: FAQ_TITLE,
  description: FAQ_DESCRIPTION,
  path: FAQ_PATH,
})

export default function FaqPage() {
  return (
    <ContentShell
      currentPath={FAQ_PATH}
      jsonLd={faqPageJson(faqItems)}
    >
      <h1>Frequently asked questions</h1>

      {faqItems.map((item) => (
        <section key={item.question}>
          <h2>{item.question}</h2>
          <p>
            <LinkedText text={item.answer} />
          </p>
        </section>
      ))}
    </ContentShell>
  )
}
