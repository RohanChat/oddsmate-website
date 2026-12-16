import type { FaqEntry } from "@/lib/structured-data"

/**
 * Visible FAQ copy. The FAQ page and its FAQPage JSON-LD both read this
 * list, so the schema text is the text on the page.
 * Questions and page structure match the existing FAQ. Answers describe the
 * trading-agent product and do not name a book or a venue.
 */
export const faqItems = [
  {
    question: "What is ODDS/MATE?",
    answer:
      "ODDS/MATE is an all-in-one AI sports trading agent you text in iMessage. It researches games, finds markets, gives picks, sends alerts, and places trades by text.",
  },
  {
    question: "How does ODDS/MATE work?",
    answer:
      "You text it in iMessage. It researches the game, finds the market, explains the price, and gives a pick. It can watch for whale activity, volume or price moves and text you. Reply go and it places the trade.",
  },
  {
    question: "Which platforms does ODDS/MATE cover?",
    answer:
      "It finds the market from the text thread and works the price there. This site does not list partner books or venues.",
  },
  {
    question: "Is ODDS/MATE a sportsbook or a betting exchange?",
    answer:
      "No. It is an AI sports trading agent in iMessage, not a sportsbook or a betting exchange. You confirm a trade by replying go, and it places that trade by text.",
  },
  {
    question: "What alerts can I receive?",
    answer:
      "Whale, volume and price-move alerts, sent to you by text.",
  },
  {
    question: "Can I place trades or bets through ODDS/MATE?",
    answer:
      "Yes. Reply go in the thread and ODDS/MATE places the trade by text. It does not send an order until you confirm.",
  },
  {
    question: "How do I get access?",
    answer:
      "Start at https://www.oddsmate.ai/register-interest, then text ODDS/MATE in iMessage. It is free to start.",
  },
  {
    question: "Does ODDS/MATE give financial or betting advice?",
    answer:
      "No. Picks are analysis, not guarantees or financial, investment or betting advice. You can lose money if you trade.",
  },
  {
    question: "Is there a public price list?",
    answer:
      "It is free to start. There is no separate public price list on this page. Start details are at https://www.oddsmate.ai/register-interest.",
  },
  {
    question: "Is ODDS/MATE the same as oddsmate.com.au?",
    answer:
      "No. oddsmate.com.au is a separate business. ODDS/MATE is at https://www.oddsmate.ai.",
  },
  {
    question: "How is ODDS/MATE different from Telegram or Discord alert bots?",
    answer:
      "ODDS/MATE is an all-in-one agent in iMessage: research, markets, picks, alerts, and trades placed by text. It is not a single-purpose alert bot in another chat app.",
  },
] as const satisfies readonly FaqEntry[]
