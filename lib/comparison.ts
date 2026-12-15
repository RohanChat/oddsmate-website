import type { FaqEntry } from "@/lib/structured-data"

import { PRICE_CHECKED_LABEL } from "@/lib/positioning"
import { SITE_URL } from "@/lib/site"

export const TOOLS_DISCLOSURE =
  "We make ODDS/MATE. We've included it where it fits and said where others are better."

export const TOOLS_QUICK_ANSWER =
  "There's no single best AI betting tool; it depends on the job. For custom models, Rithmm. For +EV and line shopping, OddsJam or Unabated. For props research, Outlier. For tracking, Pikkit or Juice Reel. For one place that does research, picks, alerts and places the trade by text, ODDS/MATE."

export const TOOLS_ORDER_NOTE =
  "ODDS/MATE is listed first because this is our site. That is not a ranking. Read the best-for column and pick the job you actually have."

export const PRICE_COLUMN = `Starting price (checked ${PRICE_CHECKED_LABEL})`

export type ComparisonTool = {
  name: string
  url: string
  bestFor: string
  whatItDoes: string
  where: string
  price: string
  priceHref: string
  placesTrades: string
  blurb: string
}

export const comparisonTools: readonly ComparisonTool[] = [
  {
    name: "ODDS/MATE",
    url: SITE_URL,
    bestFor: "Research, picks, alerts and the trade in one text thread",
    whatItDoes:
      "Researches the game, finds the market, explains fair price vs the market, gives a pick with reasons, sends whale, volume and price-move alerts, and places the trade when you reply go.",
    where: "iMessage on iPhone, iPad and Mac. No separate app.",
    price: "Free to start",
    priceHref: `${SITE_URL}/register-interest`,
    placesTrades: "Yes. You reply go to confirm.",
    blurb:
      "ODDS/MATE is the all-in-one row, and we make it, so read the others before you decide it is the one you need. You text it in iMessage. It researches the game, finds the market, sets a fair price against the market price, and gives a pick with the reasons. It sends whale, volume and price-move alerts, and it places the trade when you reply go. You confirm every order. It is free to start, with no separate app. It is the wrong tool if you want to build your own model factors, run a full odds screen, or keep a long tracked history. Use Rithmm, Unabated or Pikkit for those jobs.",
  },
  {
    name: "Rithmm",
    url: "https://www.rithmm.com/pricing",
    bestFor: "Custom models you can inspect",
    whatItDoes:
      "Model projections for props and game markets, recommended bets, matchup research, and an optional AI analyst called Scout on the higher plans.",
    where: "Web, iOS and Android.",
    price: "$29.99/mo",
    priceHref: "https://www.rithmm.com/pricing",
    placesTrades: "No. You place the bet.",
    blurb:
      "Rithmm is the tool to open when you want your own model, not a text that decides for you. Its pricing page lists Core at $29.99 a month, with predictions, recommended bets and matchup research, and a 7-day trial. Scout, the AI analyst that explains a play, is not on Core. Pro is $49.99 a month and Premium is $99.99. You still place the bet yourself. That is the limit, and it is also why a model builder is better than ODDS/MATE if the work you want is custom factors, player-impact tweaks and a leaderboard of models. Checked on rithmm.com/pricing on 15 December 2026.",
  },
  {
    name: "Action Network",
    url: "https://www.actionnetwork.com/subscribe",
    bestFor: "Signals, projections and editorial around the slate",
    whatItDoes:
      "Odds, expert picks, bet tracking and alerts on the free tier. PRO adds money percentages, system picks, premium articles, prop projections and line alerts.",
    where: "Web and the Action app.",
    price: "Free tier. PRO from $14.99/week or $24.99/mo",
    priceHref: "https://www.actionnetwork.com/subscribe",
    placesTrades: "No.",
    blurb:
      "Action Network is a media and signals product. The subscribe page lists a free ACTION tier with live odds, expert picks, basic tracking and some articles, and Action PRO at $14.99 a week, $24.99 a month or $119.99 a year. PRO is where the money percentages, system picks, premium writing and prop projections sit. It does not place a trade for you, and it is not a custom model. Use it when you want a staff of analysts and betting signals in an app you already know. Use a different row if you want the fair-price work and the order in one iMessage thread. Prices checked on actionnetwork.com/subscribe on 15 December 2026.",
  },
  {
    name: "OddsJam",
    url: "https://oddsjam.com/subscribe",
    bestFor: "+EV and line shopping",
    whatItDoes:
      "Line shopping, sharp-money alerts, and paid plans for arbitrage, positive EV, middles and promo conversion. A fantasy optimizer is the lowest listed plan.",
    where: "Web and the OddsJam app.",
    price: "From $1.90/day, billed monthly",
    priceHref: "https://oddsjam.com/subscribe",
    placesTrades: "No. You place the bet.",
    blurb:
      "OddsJam is a price-finding product, and it is better than ODDS/MATE at that narrow job. On 15 December 2026 its subscribe page listed Fantasy Optimizer at $1.90 per day, billed monthly, Sharp Money at $6.60 per day, and a live positive-EV plan at an introductory $8.30 per day. The page also offers seven days before you pay. Plans and the daily rate change with region, so open the page before you compare it with a monthly price elsewhere. OddsJam finds the number. It does not take the order for you. If your work is shopping prices and positive EV all day, start here or at Unabated, not with a text agent.",
  },
  {
    name: "Unabated",
    url: "https://tools.unabated.com/pricing",
    bestFor: "Odds screens and market-maker prices",
    whatItDoes:
      "Prop and game odds screens, a props simulator, DFS entry tools and market-based projections. Higher tiers add more market makers, the Unabated Line and alt-line tools.",
    where: "Web, at tools.unabated.com.",
    price: "$99/mo",
    priceHref: "https://tools.unabated.com/pricing",
    placesTrades: "No.",
    blurb:
      "Unabated is built for people who live in an odds screen. Its pricing page lists Props+ at $99 a month, with a prop screen, a game screen limited to one market maker, a props simulator and DFS tools. Premium is $199 a month and adds every market maker, the Unabated Line and alt-line calculators. Concierge is $799. It does not place the bet. The entry plan's one-market-maker limit is the catch: shopping a whole board means the higher tier. ODDS/MATE will not replace this if you want a professional screen. Use Unabated for the screen, and a text agent only if you also want the research and the order in iMessage. Checked on tools.unabated.com/pricing on 15 December 2026.",
  },
  {
    name: "Dimers",
    url: "https://www.dimers.com/subscription",
    bestFor: "Model probabilities and a few free best bets",
    whatItDoes:
      "Game and prop predictions with a stated probability and edge, plus an AI assistant called Dimebot on the paid plan. Three best bets are free each day.",
    where: "Web. The app is for Pro subscribers.",
    price: "Free bets daily. Pro $29.99/mo",
    priceHref: "https://www.dimers.com/subscription",
    placesTrades: "No. You place the bet.",
    blurb:
      "Dimers publishes model probabilities and best bets, and it gives three best bets away every day. Dimers Pro is $29.99 a month, $149.99 for six months or $199.99 for the first year, and that plan unlocks the full board, props, projections and Dimebot, its AI assistant. It does not place the trade. The app is for Pro, so the free path is the website. Choose Dimers when you want a published probability next to a price and you will bet it yourself. Choose ODDS/MATE when you want the alert and the order in one thread. Prices checked on dimers.com/subscription on 15 December 2026.",
  },
  {
    name: "Leans.ai",
    url: "https://leans.ai/upgrade/",
    bestFor: "A daily AI pick, if you want a pick service",
    whatItDoes:
      "A daily AI pick, a parlay builder and sleeper notes on the entry plan. Higher plans add more graded game and prop picks and alerts.",
    where: "Web, delivered as a daily feed.",
    price: "$49/mo",
    priceHref: "https://leans.ai/upgrade/",
    placesTrades: "No. You place the bet.",
    blurb:
      "Leans.ai sells daily AI picks. The upgrade page lists Intel at $49 a month or $499 a year, with a pick of the day, a parlay builder and sleeper notes, delivered as a feed. Executive is $349 a month and adds more graded game and prop picks. The tiers above that are thousands of dollars a year. It does not show a fair-price worksheet the way a model tool does, and it does not place the bet. Use Leans if you want a pick delivered each day and you will size it yourself. It is a poor fit if you want to ask follow-ups and then send the order by text.",
  },
  {
    name: "Outlier",
    url: "https://help.outlier.bet/en/articles/12556823-choosing-the-right-outlier-plan-for-your-betting-style",
    bestFor: "Props research",
    whatItDoes:
      "Prop and game research, trends, injury context and line movement. Higher plans add positive-EV markers, odds movement and arbitrage tools. A 7-day trial is offered.",
    where: "iOS and Android app.",
    price: "$19.99/mo",
    priceHref:
      "https://help.outlier.bet/en/articles/12556823-choosing-the-right-outlier-plan-for-your-betting-style",
    placesTrades: "No. It can open a slip; you confirm.",
    blurb:
      "Outlier is the props research app in this list. Its plan guide lists Premium at $19.99 a month for props, trends, visuals, injury reports and alerts, Premium+ at $29.99 with a positive-EV badge and odds-movement charts, and Pro at $79.99 with the full EV feed, middling and arbitrage tools. The site also offers a 7-day trial. Another Outlier page has shown a different Pro price, so recheck Pro before you buy it. Outlier can open a bet slip. You still confirm the bet. For a night of prop research, it is ahead of ODDS/MATE. Checked on Outlier's help center on 15 December 2026.",
  },
  {
    name: "Pikkit",
    url: "https://pikkit.com/pro",
    bestFor: "Tracking bets and closing line value",
    whatItDoes:
      "Bet tracking, line shopping and social features on the free plan. Pro adds closing-line analysis, alerts, exports and deeper filters.",
    where: "iOS, Android and the web for Pro.",
    price: "Free. Pro $29.99/mo or $199.99/yr",
    priceHref: "https://pikkit.com/blog/pikkit-pro-black-friday-sale",
    placesTrades: "No.",
    blurb:
      "Pikkit is a tracker first. The Pro page lists bet tracking, line shopping and the social features on the free plan, and puts closing-line analysis, odds alerts, exports and deeper filters on Pro. Pikkit's own site states Pro at $29.99 a month or $199.99 a year, in a 27 November 2026 post that says the monthly price was not on sale. Confirm it at checkout. Pikkit does not place a bet and it does not research a game for you. It is better than ODDS/MATE at knowing whether you beat the close. Use it, or Juice Reel, when tracking is the hole. A text agent does not replace a bet history.",
  },
  {
    name: "PropsBot",
    url: "https://propsbot.ai/pricing/",
    bestFor: "Prop signals with a score",
    whatItDoes:
      "Confidence scores, edge scores and AI signals for NBA, MLB, NFL and NHL props. The same features are on every billing term.",
    where: "Web checkout, then the iOS or Android app.",
    price: "$49.99/mo",
    priceHref: "https://propsbot.ai/pricing/",
    placesTrades: "No. You place the bet.",
    blurb:
      "PropsBot sells scored prop signals. Its pricing page lists $49.99 a month, $254.99 for six months or $419.99 a year, and every term includes confidence scores, edge scores and its three AI signals across NBA, MLB, NFL and NHL. You subscribe on the web and sign in to the app. It does not place the bet. You get the score, not a model you edit and not a tracker. Outlier is the broader props workspace. PropsBot is the narrower feed. Pick it if you want that score in an app and you will track the bets somewhere else. Checked on propsbot.ai/pricing on 15 December 2026.",
  },
  {
    name: "Juice Reel",
    url: "https://www.juicereel.com/",
    bestFor: "Tracking synced from your accounts",
    whatItDoes:
      "Imports bets, shows profit and loss, and publishes track records for a picks marketplace. The tracker is free. Individual pick subscriptions are priced separately.",
    where: "iOS and Android.",
    price: "Free",
    priceHref: "https://www.juicereel.com/",
    placesTrades: "No.",
    blurb:
      "Juice Reel is the other tracker to look at, next to Pikkit. Its homepage says the app is free on iOS and Android, and that bets are imported so the record is not a screenshot. You get profit and loss by sport and bet type, and you can read other people's verified records. Subscribing to someone else's picks is a separate price, so free means the tracker, not every pick. It does not research a game for you and it does not place your bet. Use Juice Reel for an honest history. Use ODDS/MATE for the next decision and the order. Checked on juicereel.com on 15 December 2026.",
  },
]

export const comparisonFaq = [
  {
    question: "What is the best AI for sports betting?",
    answer:
      "There is no single best AI for sports betting. It depends on the job. Rithmm is the stronger choice for custom models. OddsJam and Unabated are stronger for positive expected value and line shopping. Outlier is stronger for props research. Pikkit and Juice Reel are stronger for tracking. ODDS/MATE is the one place that researches, picks, alerts and places the trade by text.",
  },
  {
    question: "Is there an AI that places bets for you?",
    answer:
      "Yes. ODDS/MATE places the trade by text after you reply go. You confirm every order, and it does not send one on its own. The other tools in this comparison research, score, track or send picks. They do not place the trade for you. You still review the price and the reason before you confirm.",
  },
  {
    question: "Are AI betting picks accurate?",
    answer:
      "No tool can promise accurate picks. A model can be right about the price and still lose the bet, and a lucky winner can be a bad price. Ask whether the tool shows a fair price against the market and a reason you can check. Then track closing line value over a real sample. Treat every pick as analysis, not a guarantee.",
  },
  {
    question: "Is there a free AI sports betting tool?",
    answer:
      "ODDS/MATE is free to start. Dimers publishes a few free best bets each day, and its Pro plan is paid. Pikkit and Juice Reel let you track without paying. Action Network has a free tier and a paid PRO plan. Rithmm, OddsJam, Unabated, Outlier, Leans.ai and PropsBot start on a paid plan, sometimes after a trial. Open the linked price before you subscribe.",
  },
] as const satisfies readonly FaqEntry[]

export const howToChoose = [
  {
    title: "You want a model you can edit",
    body: "Start with Rithmm. Building factors and reading a projection is a different job from asking for one pick in a text.",
  },
  {
    title: "You want the price, not the story",
    body: "Start with OddsJam or Unabated. Line shopping and positive EV need a screen and fresh prices. A chat thread is the wrong primary tool for that job.",
  },
  {
    title: "You want props",
    body: "Start with Outlier for the research workspace, or PropsBot if you want a scored feed and nothing else.",
  },
  {
    title: "You want to know if you are any good",
    body: "Start with Pikkit or Juice Reel. Tracking and closing line value are how you grade the decision. Neither tool replaces the decision itself.",
  },
  {
    title: "You want one thread",
    body: "Start with ODDS/MATE if you want research, a pick with reasons, whale and price-move alerts, and the trade placed by text after you reply go.",
  },
] as const
