import { LinkedText } from "@/components/linked-text"
import { faqSlug } from "@/lib/faq"

export function FaqList({
  items,
}: {
  items: readonly { question: string; answer: string }[]
}) {
  return (
    <>
      {items.map((item) => (
        <section key={item.question} id={faqSlug(item.question)}>
          <h2>{item.question}</h2>
          <p>
            <LinkedText text={item.answer} />
          </p>
        </section>
      ))}
    </>
  )
}
