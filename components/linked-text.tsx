const URL_PATTERN = /https?:\/\/[^\s)]+/g

function splitTrailingPunctuation(value: string) {
  const match = value.match(/^(.*?)([.,;:]+)$/)
  if (!match) return { href: value, trailing: "" }
  return { href: match[1], trailing: match[2] }
}

/** Renders a string, linking any URLs without changing the visible characters. */
export function LinkedText({ text }: { text: string }) {
  const nodes: React.ReactNode[] = []
  let last = 0

  for (const match of text.matchAll(URL_PATTERN)) {
    const raw = match[0]
    const index = match.index ?? 0
    if (index > last) nodes.push(text.slice(last, index))

    const { href, trailing } = splitTrailingPunctuation(raw)
    nodes.push(
      <a key={`${href}-${index}`} href={href}>
        {href}
      </a>
    )
    if (trailing) nodes.push(trailing)
    last = index + raw.length
  }

  if (last < text.length) nodes.push(text.slice(last))
  if (nodes.length === 0) return text
  return <>{nodes}</>
}
