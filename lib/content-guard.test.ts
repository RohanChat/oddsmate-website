import assert from "node:assert/strict"
import test from "node:test"

import { faqItems } from "./faq.ts"
import { llmsFullTxt, llmsTxt } from "./llms.ts"
import {
  ABOUT_DESCRIPTION,
  ABOUT_TITLE,
  FAQ_DESCRIPTION,
  FAQ_TITLE,
  IMESSAGE_GUIDE_DESCRIPTION,
  IMESSAGE_GUIDE_TITLE,
  REGISTER_INTEREST_DESCRIPTION,
  REGISTER_INTEREST_TITLE,
  SITE_DESCRIPTION,
  SITE_TITLE,
} from "./site.ts"
import { faqNode, structuredData } from "./structured-data.ts"

const BANNED =
  /polymarket|kalshi|fanduel|draftkings|betmgm|coming soon/i

const descriptions = [
  SITE_DESCRIPTION,
  REGISTER_INTEREST_DESCRIPTION,
  ABOUT_DESCRIPTION,
  FAQ_DESCRIPTION,
  IMESSAGE_GUIDE_DESCRIPTION,
  llmsTxt,
  llmsFullTxt,
  ...faqItems.map((item) => item.answer),
  JSON.stringify(structuredData),
]

test("titles stay on the existing tags", () => {
  assert.equal(SITE_TITLE, "ODDS/MATE | AI Odds Assistant on iMessage")
  assert.equal(REGISTER_INTEREST_TITLE, "Early Access Waitlist.")
  assert.equal(ABOUT_TITLE, "About ODDS/MATE")
  assert.equal(FAQ_TITLE, "ODDS/MATE FAQ")
  assert.equal(IMESSAGE_GUIDE_TITLE, "Prediction market alerts on iMessage")
})

test("new descriptions, FAQ answers, llms files and JSON-LD do not name venues or say coming soon", () => {
  for (const text of descriptions) {
    assert.equal(BANNED.test(text), false, text.slice(0, 80))
  }
  assert.match(SITE_DESCRIPTION, /AI sports trading agent/)
  assert.ok(SITE_DESCRIPTION.length <= 155)
})

test("FAQ schema text matches the visible answers", () => {
  const schema = faqNode(faqItems, "/faq")
  assert.equal(schema.mainEntity.length, faqItems.length)
  schema.mainEntity.forEach((entity, index) => {
    assert.equal(entity.name, faqItems[index].question)
    assert.equal(entity.acceptedAnswer.text, faqItems[index].answer)
  })
})

test("llms files carry the trading-agent positioning and the FAQ", () => {
  for (const body of [llmsTxt, llmsFullTxt]) {
    assert.match(body, /all-in-one AI sports trading agent/)
    assert.match(body, /places trades by text/)
  }
  assert.match(llmsFullTxt, /What is ODDS\/MATE\?/)
  assert.match(llmsFullTxt, /Reply go and it places the trade/)
})

test("JSON-LD keeps Organization and SoftwareApplication", () => {
  const types = structuredData["@graph"].map((node) => node["@type"])
  assert.deepEqual(types, ["Organization", "WebSite", "SoftwareApplication"])
})
