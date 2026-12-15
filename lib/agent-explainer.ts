import type { FaqEntry } from "@/lib/structured-data"

export const AGENT_DEFINITION =
  "An AI sports trading agent is software that runs the betting loop on your instruction: research, market selection, pricing, alerts and execution. You confirm each trade before it sends. A picks app only publishes a play. A chatbot only answers."

export const agentComparison = {
  columns: ["AI sports trading agent", "Picks app", "Chatbot"],
  rows: [
    {
      label: "Live data",
      cells: [
        "Yes. Prices and moves show up in the thread.",
        "Often a feed you have to open.",
        "Only if it is connected to live prices. Many are not.",
      ],
    },
    {
      label: "Reasoning shown",
      cells: [
        "Yes. Fair price, market price and the reasons.",
        "Sometimes a grade, not always the price gap.",
        "Usually a paragraph, often with no fair price.",
      ],
    },
    {
      label: "Alerts",
      cells: [
        "Yes. Whale, volume and price-move alerts.",
        "Sometimes, inside the app.",
        "Rarely. You usually have to ask again.",
      ],
    },
    {
      label: "Places trades",
      cells: [
        "Yes, after you reply go.",
        "Usually no. You place the bet.",
        "No.",
      ],
    },
    {
      label: "Where you use it",
      cells: [
        "iMessage, on iPhone, iPad and Mac.",
        "A separate app or website.",
        "A chat window in a browser or an app.",
      ],
    },
  ],
} as const

export const agentSteps = [
  {
    name: "Ask",
    prompt: "You: What should I bet on tonight?",
    reply:
      "ODDS/MATE: On it. I will check the board and come back with one spot, or tell you to pass.",
  },
  {
    name: "Research",
    prompt: "You: What has the price missed?",
    reply:
      "ODDS/MATE: Late game. Rest and travel are not in the number. The market is still 22¢.",
  },
  {
    name: "Pick",
    prompt: "You: So what is the pick?",
    reply:
      "ODDS/MATE: Fair price 31¢ against a 22¢ market. The gap is the rest and the travel. I would take 22¢. If that gap closes, pass.",
  },
  {
    name: "Alert",
    prompt: "You: Ping me if it moves.",
    reply:
      "ODDS/MATE: Price move. 22¢ to 31¢ in four minutes, with a volume spike. Want the fair price against the new number?",
  },
  {
    name: "Trade",
    prompt: "You: go",
    reply:
      "ODDS/MATE: Confirmed. Trade placed from this thread. Ask here for the status until settlement.",
  },
] as const

export const agentControls = [
  "You confirm every trade. Nothing is sent until you reply go.",
  "You set the alert thresholds for whale size, volume and price moves.",
  "You can ask a follow-up in the same thread before you decide.",
] as const

export const agentAudience =
  "It is for someone who wants the research, the pick, the alert and the order in one iMessage thread, and who will still say no when the price is fair. It is a poor fit if you want to build your own model or live in an odds screen."

export const agentFaq = [
  {
    question: "What is the best AI sports trading bot?",
    answer:
      "A trading agent is the bot that can research, price, alert and execute on your instruction. A picks bot only publishes a play. ODDS/MATE is an AI sports trading agent in iMessage: it shows the fair price and the reasons, sends whale, volume and price-move alerts, and places the trade when you reply go. You still confirm every order.",
  },
  {
    question: "Is there an AI agent that places sports bets for me?",
    answer:
      "Yes. ODDS/MATE places the trade by text after you reply go. You set the decision and you confirm it. It will not send an order just because a model is confident. If you want research only, stop before you reply go. The thread keeps the reason, the price and the confirmation in one place.",
  },
  {
    question: "Does it work on iPhone?",
    answer:
      "Yes. ODDS/MATE works in iMessage, so it runs on iPhone, iPad and Mac. You do not install a separate app. Open the thread, ask the question and read the reply. Alerts arrive as messages. When you want the trade, reply go from the same conversation.",
  },
  {
    question: "How much does it cost?",
    answer:
      "ODDS/MATE is free to start. Research, picks and alerts are available without a paid plan to open the thread. If a price changes, it is shown before you are charged. You can ask what is included in the thread. Picks are analysis, not a promise that any plan will win.",
  },
] as const satisfies readonly FaqEntry[]
