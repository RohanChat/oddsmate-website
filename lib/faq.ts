import type { FaqEntry } from "@/lib/structured-data"

import { CANONICAL_COPY } from "@/lib/positioning"

/**
 * Visible FAQ copy. The FAQ page and its FAQPage JSON-LD both read this
 * list, so the schema text is the text on the page.
 */
export const faqItems = [
  {
    question: "What is ODDS/MATE?",
    answer: CANONICAL_COPY,
  },
  {
    question: "How do I start?",
    answer:
      "Get started at https://www.oddsmate.ai/register-interest, then text ODDS/MATE in iMessage. You sign up on the site and the thread opens on your iPhone, iPad or Mac. There is no separate app to install. It is free to start, and you can ask a question as soon as the thread is open.",
  },
  {
    question: "What can I ask it?",
    answer:
      'Ask it the decision, not a trivia question. Try "What should I bet on tonight?", "Best spot in the late games?" or "Why is this line moving?" You can also ask for the fair price against the market, the reason for a move, or an alert when a price or a whale trade hits a level you set.',
  },
  {
    question: "Does ODDS/MATE place trades for me?",
    answer:
      "Yes. When a pick is in the thread, reply go to confirm and ODDS/MATE places the trade by text. It does not send an order until you confirm. You can ask a follow-up, change your mind, or pass. Settlement stays in the same messages, so you do not leave iMessage to finish the loop.",
  },
  {
    question: "What alerts does it send?",
    answer:
      "ODDS/MATE sends whale, volume and price-move alerts into your iMessage thread when the move meets the threshold you set. A whale alert is a large trade. A volume alert is a spike in activity. A price-move alert fires when the number jumps. You can ask why it fired and what to do next in the same thread.",
  },
  {
    question: "How does it pick?",
    answer:
      "It researches the game, sets a fair price and compares that price with the market. The pick shows the gap and the reasons: what the market has not priced, how the line moved, and whether the gap is large enough to matter. If it cannot defend a number, it tells you to pass instead of forcing a play.",
  },
  {
    question: "What sports does it cover?",
    answer:
      "It covers the sports on the current board, including football, basketball, baseball, hockey, college games and soccer. Text the sport or the matchup you care about. Coverage follows the markets it can research and trade. If a game is not on the board, ODDS/MATE says so rather than guessing a price.",
  },
  {
    question: "How much does it cost?",
    answer:
      "ODDS/MATE is free to start. You can text it for research, picks and alerts without paying to open the thread. If a paid plan is offered later, the price is shown before you are charged. There is no charge hidden in the first message, and you can ask what is included before you rely on it.",
  },
  {
    question: "Do I need an app?",
    answer:
      "No. ODDS/MATE works in iMessage on iPhone, iPad and Mac. You text it the way you text a person, and the research, the pick, the alerts and the trade confirmation all come back in that thread. There is no app to install and no separate dashboard you have to keep open.",
  },
  {
    question: "Is it accurate?",
    answer:
      "Picks are analysis, not guarantees. ODDS/MATE shows the fair price, the market price and the reasons so you can see the work. A winner can still be a bad price, and a loser can be a good one. Track closing line value over a real sample, and only risk what you can afford to lose.",
  },
] as const satisfies readonly FaqEntry[]

export const faqTeaserQuestions = [
  "What is ODDS/MATE?",
  "Does ODDS/MATE place trades for me?",
  "What alerts does it send?",
  "How much does it cost?",
] as const

export function faqSlug(question: string) {
  return question
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
}
