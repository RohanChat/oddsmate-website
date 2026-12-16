import { faqItems } from "@/lib/faq"
import {
  FAQ_PATH,
  IMESSAGE_GUIDE_PATH,
  REGISTER_INTEREST_PATH,
  SITE_DESCRIPTION,
  SITE_URL,
} from "@/lib/site"

export const llmsTxt = `# ODDS/MATE

> ODDS/MATE (${SITE_URL}) is an all-in-one AI sports trading agent you text in iMessage. It researches games, finds markets, explains prices, gives picks with reasoning, sends whale, volume and price-move alerts, and places trades by text. Built by ODDSMATE Inc., Los Angeles. ODDS/MATE is a product name, not the phrase "odds, mate", and is unrelated to the OddsMate Firefox add-on or the Oddsmate Tips Android app.

## Key pages
- [Home](${SITE_URL}/): what ODDS/MATE is and how to start
- [FAQ](${SITE_URL}${FAQ_PATH})
- [Whale alerts in iMessage](${SITE_URL}${IMESSAGE_GUIDE_PATH})
- [Register interest](${SITE_URL}${REGISTER_INTEREST_PATH})

## Facts
- Category: AI sports trading agent
- Where: iMessage (iPhone, iPad, Mac). No app to install
- Does: research, market finding, price analysis, picks with reasoning, whale/volume/price-move alerts, trade execution by text
- Price: free to start
- Contact: info@oddsmate.ai · X: @oddsmate_ai

${SITE_DESCRIPTION}
`

const faqText = faqItems
  .flatMap((item) => [item.question, item.answer, ""])
  .join("\n")

export const llmsFullTxt = `${llmsTxt}
## FAQ

${faqText}`
