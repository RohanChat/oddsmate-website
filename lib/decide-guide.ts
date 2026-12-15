import type { FaqEntry } from "@/lib/structured-data"

export const DECIDE_SHORT_ANSWER =
  "Bet only when you can say why the price is wrong and what the price should be. Start from the number, not the team. Check what the market has missed, read who moved the line, and set a fair price. If you cannot name that price, pass on the bet."

export const decideSteps = [
  {
    name: "Start from the price, not the team",
    text: "The decision is a number, not a jersey. Before you pick a side, write down the price you would need to see to bet. If the market is already there, you do not have a bet. Liking a team, a player or a story is how people talk themselves into a fair price. Pass on those.",
  },
  {
    name: "Check what the market has not priced",
    text: "Look for facts the price has not absorbed yet. Injuries, rest and travel, weather, motivation and lineup news are the usual list. A fact everyone has seen all day is probably in the number. A fact that just changed, or that the market is slow to weight, is the one that can move your fair price. If nothing is new, you are guessing.",
  },
  {
    name: "Read the line move",
    text: "Compare the open with the price now, and ask who moved it. A move on size and volume is information. A move on a public story, with no size behind it, is often noise. Note the direction and the timing. If you cannot tell whether the move agrees with your reason, you do not understand the bet yet.",
  },
  {
    name: "Set your fair price",
    text: "Say the price you think is right, in cents or in the American number, before you look for a softer one. The gap between that fair price and the market is the only reason to bet. If you cannot set the fair price, pass. A tool can help you do the work. It cannot make a missing number appear.",
  },
  {
    name: "Size small, log it, and track the close",
    text: "Stake an amount you can repeat, not an amount that has to win. Log the price you took, the fair price and the reason. When the market closes, record that price too. Closing line value, over a real sample, tells you if the decision was good. One result does not.",
  },
] as const

export const decideExample = [
  { from: "you" as const, text: "What should I bet on tonight?" },
  {
    from: "agent" as const,
    text: "Late game, the side. Market price 22¢. Fair price 31¢. Rest and travel are not in the number yet. Book A is -145 and Book B is -150. The 22¢ is the better price.",
  },
  { from: "you" as const, text: "go" },
  {
    from: "agent" as const,
    text: "Trade placed at 22¢. I will log the close so you can judge the number, not just the result.",
  },
]

export const decideMistakes = [
  {
    title: "Chasing",
    body: "A loss is not a reason to raise the stake or to take the next number you see. The next bet still needs its own fair price.",
  },
  {
    title: "Short-priced accumulators",
    body: "Stacking heavy favorites feels safe and pays like a long shot when one leg fails. Each leg still needs a price you can defend on its own.",
  },
  {
    title: "Betting your team",
    body: "Supporting a club is not an edge. If the only reason is that you want them to win, the price is probably already fair, and you should pass.",
  },
] as const

export const decideFaq = [
  {
    question: "How do I decide what to bet on?",
    answer:
      "Decide from the price. Say why the market is wrong and what the fair price is. Check injuries, rest, travel, weather, motivation and lineup news the number has not absorbed. Read who moved the line. If you cannot set a fair price, pass. If you can, size it small, log it and track the closing line.",
  },
  {
    question: "What should I bet on tonight?",
    answer:
      "Only a price you can explain. Text ODDS/MATE \"what should I bet on tonight?\" and read the fair price, the market price and the reasons. If the gap is real and you would take that number, reply go. If the reason is that you like the team, or that the price is short and feels safe, pass.",
  },
  {
    question: "Can AI tell me what to bet on?",
    answer:
      "An AI can research the game, compare a fair price with the market and show the reasons. That is what ODDS/MATE does in iMessage. It cannot guarantee a winner. Use it to see the work, then decide. If it cannot defend a number, the right action is to pass, including when the AI is the one saying so.",
  },
  {
    question: "How much should I bet?",
    answer:
      "Small enough that one result does not matter. Use a stake you can repeat for a long sample, not a stake that has to hit. Short-priced accumulators and chasing a loss both break that rule. Log the stake and the closing price. If you cannot track it, the stake is too casual to learn from.",
  },
] as const satisfies readonly FaqEntry[]
