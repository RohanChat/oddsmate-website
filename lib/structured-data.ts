import {
  FAQ_PATH,
  ORGANIZATION_NAME,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_URL,
} from "@/lib/site"

const organizationId = `${SITE_URL}/#organization`
const websiteId = `${SITE_URL}/#website`
const applicationId = `${SITE_URL}/#app`

/**
 * Factual description of the product already stated on the site.
 * Omits pricing, trials, waitlist status, ratings, accuracy figures,
 * and insider claims. No sameAs: the site does not link social profiles.
 */
export const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": organizationId,
      name: ORGANIZATION_NAME,
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: `${SITE_URL}/images/oddsmate-logo.png`,
      },
      brand: {
        "@type": "Brand",
        name: SITE_NAME,
      },
    },
    {
      "@type": "WebSite",
      "@id": websiteId,
      name: SITE_NAME,
      url: SITE_URL,
      description: SITE_DESCRIPTION,
      publisher: {
        "@id": organizationId,
      },
    },
    {
      "@type": "SoftwareApplication",
      "@id": applicationId,
      name: SITE_NAME,
      url: SITE_URL,
      applicationCategory: "FinanceApplication",
      description: SITE_DESCRIPTION,
      provider: {
        "@id": organizationId,
      },
      featureList: [
        "Compare odds across Polymarket, Kalshi, FanDuel, DraftKings and BetMGM",
        "Ask about a market by text and get the best available odds",
        "Alerts for whale trades, volume spikes and line movement, sent by text",
        "Analysis of market data, including historical base rates, expected value and sentiment",
      ],
    },
  ],
}

export function structuredDataJson() {
  return jsonLd(structuredData)
}

export type FaqEntry = {
  question: string
  answer: string
}

export function webPageJson(page: {
  name: string
  description: string
  path: string
}) {
  return jsonLd({
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: page.name,
    description: page.description,
    url: `${SITE_URL}${page.path}`,
    isPartOf: { "@id": websiteId },
    publisher: { "@id": organizationId },
  })
}

export function faqPageJson(items: readonly FaqEntry[]) {
  return jsonLd({
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${SITE_URL}${FAQ_PATH}#faq`,
    url: `${SITE_URL}${FAQ_PATH}`,
    isPartOf: { "@id": websiteId },
    publisher: { "@id": organizationId },
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  })
}

function jsonLd(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c")
}
