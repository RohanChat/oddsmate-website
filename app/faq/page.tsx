import { ContentShell } from "@/components/content-shell"
import { FaqList } from "@/components/faq-list"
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
    <ContentShell currentPath={FAQ_PATH} jsonLd={faqPageJson(faqItems, FAQ_PATH)}>
      <h1>ODDS/MATE questions, answered</h1>
      <FaqList items={faqItems} />
    </ContentShell>
  )
}
