import assert from "node:assert/strict"
import { readdirSync, readFileSync, statSync } from "node:fs"
import { join, relative } from "node:path"
import test from "node:test"

import { AGENT_DEFINITION } from "./agent-explainer.ts"
import { comparisonFaq, comparisonTools, TOOLS_QUICK_ANSWER } from "./comparison.ts"
import { DECIDE_SHORT_ANSWER, decideFaq, decideSteps } from "./decide-guide.ts"
import { faqItems } from "./faq.ts"
import { llmsFullTxt, llmsTxt } from "./llms.ts"
import { CANONICAL_COPY } from "./positioning.ts"
import {
  AGENT_DESCRIPTION,
  DECIDE_DESCRIPTION,
  DECIDE_H1,
  DECIDE_PATH,
  SITE_DESCRIPTION,
  TOOLS_DESCRIPTION,
} from "./site.ts"
import { faqNode, howToNode } from "./structured-data.ts"

const BANNED =
  /polymarket|kalshi|fanduel|draftkings|betmgm|\bwaitlist\b|early access|coming soon|\binsider\b|\$1k|get access/i

const SKIP = new Set([
  "lib/waitlist-conversion.ts",
  "lib/waitlist-conversion.test.ts",
  "lib/content-guard.test.ts",
  "components/waitlist-conversion.tsx",
])

function words(value: string) {
  return value.trim().split(/\s+/).filter(Boolean).length
}

function walk(dir: string, files: string[] = []) {
  for (const entry of readdirSync(dir)) {
    if (entry === "node_modules" || entry === ".next" || entry === ".git") continue
    const path = join(dir, entry)
    const info = statSync(path)
    if (info.isDirectory()) walk(path, files)
    else if (/\.(tsx?|txt|xml|css|mjs)$/.test(entry)) files.push(path)
  }
  return files
}

test("homepage meta stays within 155 characters", () => {
  assert.ok(SITE_DESCRIPTION.length <= 155, String(SITE_DESCRIPTION.length))
  assert.ok(TOOLS_DESCRIPTION.length <= 160)
  assert.ok(DECIDE_DESCRIPTION.length <= 160)
  assert.ok(AGENT_DESCRIPTION.length <= 160)
})

test("canonical copy is 50 words and the short answers stay in range", () => {
  assert.equal(words(CANONICAL_COPY), 50)
  assert.equal(words(DECIDE_SHORT_ANSWER), 50)
  assert.equal(words(AGENT_DEFINITION), 40)
  assert.ok(words(TOOLS_QUICK_ANSWER) >= 40 && words(TOOLS_QUICK_ANSWER) <= 60)
})

test("FAQ answers are 40 to 80 words", () => {
  for (const item of [...faqItems, ...comparisonFaq, ...decideFaq]) {
    const count = words(item.answer)
    assert.ok(count >= 40 && count <= 80, `${item.question} is ${count} words`)
  }
})

test("tool blurbs are 80 to 120 words", () => {
  for (const tool of comparisonTools) {
    const count = words(tool.blurb)
    assert.ok(count >= 80 && count <= 120, `${tool.name} blurb is ${count} words`)
  }
})

test("FAQ schema text matches the visible answers", () => {
  const schema = faqNode(faqItems, "/faq")
  assert.equal(schema.mainEntity.length, faqItems.length)
  schema.mainEntity.forEach((entity, index) => {
    assert.equal(entity.name, faqItems[index].question)
    assert.equal(entity.acceptedAnswer.text, faqItems[index].answer)
  })
})

test("how-to step names match the visible headings", () => {
  const steps = decideSteps.map((step, index) => ({
    name: `Step ${index + 1}. ${step.name}`,
    text: step.text,
  }))
  const schema = howToNode({
    name: DECIDE_H1,
    description: DECIDE_DESCRIPTION,
    path: DECIDE_PATH,
    steps,
  })
  assert.equal(schema.step.length, 5)
  schema.step.forEach((step, index) => {
    assert.equal(step.name, steps[index].name)
    assert.equal(step.text, steps[index].text)
  })
})

test("llms files include the new pages and exclude banned wording", () => {
  for (const body of [llmsTxt, llmsFullTxt]) {
    assert.equal(BANNED.test(body), false)
    assert.match(body, /AI sports trading agent/)
    assert.match(body, /\/ai-sports-trading-agent/)
    assert.match(body, /\/best-ai-sports-betting-tools/)
    assert.match(body, /\/guides\/how-to-decide-what-to-bet-on/)
    assert.match(body, /\/faq/)
  }
  assert.match(llmsFullTxt, new RegExp(CANONICAL_COPY.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")))
  assert.match(llmsFullTxt, /What is ODDS\/MATE\?/)
})

test("built source has no banned product wording", () => {
  const root = join(import.meta.dirname, "..")
  const hits: string[] = []
  for (const file of walk(root)) {
    const rel = relative(root, file)
    if (SKIP.has(rel) || rel.startsWith("scripts/")) continue
    const text = readFileSync(file, "utf8")
      .replaceAll("waitlist-conversion", "")
      .replaceAll("WaitlistConversion", "")
    if (BANNED.test(text)) hits.push(rel)
  }
  assert.deepEqual(hits, [])
})
