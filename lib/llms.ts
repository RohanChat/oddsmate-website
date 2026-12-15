import { agentAudience, agentControls, agentFaq, agentSteps, AGENT_DEFINITION } from "@/lib/agent-explainer"
import { comparisonFaq, comparisonTools, howToChoose, TOOLS_DISCLOSURE, TOOLS_QUICK_ANSWER } from "@/lib/comparison"
import { decideExample, decideFaq, decideMistakes, decideSteps, DECIDE_SHORT_ANSWER } from "@/lib/decide-guide"
import { faqItems } from "@/lib/faq"
import { CANONICAL_COPY, featureCopy, FOOTER_NOTE, HERO_H1, HERO_SUB, howItWorks, WHO_ITS_FOR } from "@/lib/positioning"
import {
  AGENT_H1,
  AGENT_PATH,
  DECIDE_H1,
  DECIDE_PATH,
  FAQ_PATH,
  IMESSAGE_GUIDE_PATH,
  SITE_URL,
  TOOLS_H1,
  TOOLS_PATH,
} from "@/lib/site"

export const llmsTxt = `# ODDS/MATE

> ODDS/MATE (${SITE_URL}) is an all-in-one AI sports trading agent you text in iMessage. It researches games, finds markets, explains prices, gives picks with reasoning, sends whale, volume and price-move alerts, and places trades by text. Built by ODDSMATE Inc., Los Angeles. ODDS/MATE is a product name, not the phrase "odds, mate", and is unrelated to the OddsMate Firefox add-on or the Oddsmate Tips Android app.

## Key pages
- [Home](${SITE_URL}/): what ODDS/MATE is and how to start
- [AI sports trading agent explained](${SITE_URL}${AGENT_PATH})
- [Best AI sports betting tools 2026](${SITE_URL}${TOOLS_PATH})
- [How to decide what to bet on](${SITE_URL}${DECIDE_PATH})
- [FAQ](${SITE_URL}${FAQ_PATH})
- [Whale alerts in iMessage](${SITE_URL}${IMESSAGE_GUIDE_PATH})

## Facts
- Category: AI sports trading agent
- Where: iMessage (iPhone, iPad, Mac). No app to install
- Does: research, market finding, price analysis, picks with reasoning, whale/volume/price-move alerts, trade execution by text
- Price: free to start
- Contact: info@oddsmate.ai · X: @oddsmate_ai
`

function section(title: string, body: string) {
  return `## ${title}\n\n${body.trim()}\n`
}

const homeText = [
  HERO_H1,
  "",
  HERO_SUB,
  "",
  "What is ODDS/MATE?",
  "",
  CANONICAL_COPY,
  "",
  "How it works",
  "",
  ...howItWorks.map((step) => `${step.step}. ${step.title}. ${step.body}`),
  "",
  "Features",
  "",
  ...featureCopy.map(
    (feature) =>
      `${feature.number}. ${feature.title.replace("\n", " ")} ${feature.description}`
  ),
  "",
  "Who it's for",
  "",
  WHO_ITS_FOR,
  "",
  FOOTER_NOTE,
].join("\n")

const agentText = [
  AGENT_H1,
  "",
  AGENT_DEFINITION,
  "",
  "How ODDS/MATE works",
  "",
  ...agentSteps.flatMap((step) => [step.name, step.prompt, step.reply, ""]),
  "What you control",
  "",
  ...agentControls.map((line) => `- ${line}`),
  "",
  "Who it's for",
  "",
  agentAudience,
  "",
  "FAQ",
  "",
  ...agentFaq.flatMap((item) => [item.question, item.answer, ""]),
].join("\n")

const faqText = faqItems
  .flatMap((item) => [item.question, item.answer, ""])
  .join("\n")

const decideText = [
  DECIDE_H1,
  "",
  DECIDE_SHORT_ANSWER,
  "",
  ...decideSteps.flatMap((step, index) => [
    `Step ${index + 1}. ${step.name}`,
    step.text,
    "",
  ]),
  "What should I bet on tonight?",
  "",
  ...decideExample.map((line) =>
    line.from === "you" ? `You: ${line.text}` : `ODDS/MATE: ${line.text}`
  ),
  "",
  "Common mistakes",
  "",
  ...decideMistakes.map((item) => `${item.title}. ${item.body}`),
  "",
  "FAQ",
  "",
  ...decideFaq.flatMap((item) => [item.question, item.answer, ""]),
].join("\n")

const toolsText = [
  TOOLS_H1,
  "",
  TOOLS_DISCLOSURE,
  "",
  TOOLS_QUICK_ANSWER,
  "",
  ...comparisonTools.flatMap((tool) => [
    tool.name,
    `Best for: ${tool.bestFor}`,
    tool.whatItDoes,
    `Where: ${tool.where}`,
    `Starting price: ${tool.price} (${tool.priceHref})`,
    `Places trades for you? ${tool.placesTrades}`,
    tool.blurb,
    "",
  ]),
  "How to choose",
  "",
  ...howToChoose.map((item) => `${item.title}. ${item.body}`),
  "",
  "FAQ",
  "",
  ...comparisonFaq.flatMap((item) => [item.question, item.answer, ""]),
].join("\n")

export const llmsFullTxt = `${llmsTxt}
${section("Home", homeText)}
${section("AI sports trading agent", agentText)}
${section("FAQ", faqText)}
${section("How to decide what to bet on", decideText)}
${section("Best AI sports betting tools 2026", toolsText)}`
