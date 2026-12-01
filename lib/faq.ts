import type { FaqEntry } from "@/lib/structured-data"

/**
 * Visible FAQ copy. The FAQ page and its FAQPage JSON-LD both read this
 * list, so the schema cannot name a question that is not on the page.
 */
export const faqItems = [
  {
    question: "What is ODDS/MATE?",
    answer:
      "ODDS/MATE is a conversational AI odds assistant that works in iMessage. You can ask it about prices and markets, and it can send alerts by text.",
  },
  {
    question: "How does ODDS/MATE work?",
    answer:
      "You use it in iMessage. You can ask about odds or markets, and you can ask it to watch for whale activity, volume or line moves and to text you when those conditions are met.",
  },
  {
    question: "Which platforms does ODDS/MATE cover?",
    answer:
      "The public site lists Polymarket, Kalshi, FanDuel, DraftKings and BetMGM.",
  },
  {
    question: "Is ODDS/MATE a sportsbook or a betting exchange?",
    answer:
      "No. It is an assistant and alerting product. It is not a sportsbook, betting exchange or prediction-market venue.",
  },
  {
    question: "What alerts can I receive?",
    answer:
      "The product can send whale, volume and line-move alerts by text.",
  },
  {
    question: "Can I place trades or bets through ODDS/MATE?",
    answer:
      "The public website describes ODDS/MATE as an assistant and alerting product on iMessage, not as a venue for placing bets or trades. If you place a trade or a bet, you do that with the venue itself.",
  },
  {
    question: "How do I get access?",
    answer:
      "Early access is listed on the registration page at https://www.oddsmate.ai/register-interest.",
  },
  {
    question: "Does ODDS/MATE give financial or betting advice?",
    answer:
      "No. It is not financial, investment or betting advice. Market data and any analysis can be delayed, incomplete or wrong, and you can lose money if you trade or bet.",
  },
  {
    question: "Is there a public price list?",
    answer:
      "There is no public pricing page on oddsmate.ai at present. Access details are published on the registration page.",
  },
  {
    question: "Is ODDS/MATE the same as oddsmate.com.au?",
    answer:
      "No. oddsmate.com.au is a separate business. ODDS/MATE is at https://www.oddsmate.ai.",
  },
  {
    question: "How is ODDS/MATE different from Telegram or Discord alert bots?",
    answer:
      "ODDS/MATE is used in iMessage. It combines a conversational assistant with alerts, and the public site lists both prediction-market venues and US sportsbooks, rather than a single chat-app bot on one venue only.",
  },
] as const satisfies readonly FaqEntry[]
