import { CANONICAL_COPY, CONTENT_DATE } from "@/lib/positioning"
import {
  FAQ_PATH,
  ORGANIZATION_NAME,
  SITE_NAME,
  SITE_URL,
} from "@/lib/site"

export const organizationId = `${SITE_URL}/#org`
export const websiteId = `${SITE_URL}/#site`
export const applicationId = `${SITE_URL}/#app`

const logoUrl = `${SITE_URL}/images/oddsmate-logo.png`

/**
 * Sitewide graph. No aggregateRating: the site has no review corpus to cite.
 */
export const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": organizationId,
      name: SITE_NAME,
      legalName: ORGANIZATION_NAME,
      url: SITE_URL,
      logo: logoUrl,
      sameAs: ["https://x.com/oddsmate_ai"],
      address: {
        "@type": "PostalAddress",
        addressLocality: "Los Angeles",
        addressRegion: "CA",
        addressCountry: "US",
      },
      email: "info@oddsmate.ai",
    },
    {
      "@type": "WebSite",
      "@id": websiteId,
      url: SITE_URL,
      name: SITE_NAME,
      publisher: {
        "@id": organizationId,
      },
    },
    {
      "@type": "SoftwareApplication",
      "@id": applicationId,
      name: SITE_NAME,
      alternateName: ["OddsMate", "Odds Mate AI"],
      applicationCategory: "SportsApplication",
      applicationSubCategory: "AI sports trading agent",
      operatingSystem: "iOS, iPadOS, macOS (iMessage)",
      description:
        "ODDS/MATE is an all-in-one AI sports trading agent you text in iMessage. It researches games, finds markets, explains prices, gives picks with reasoning, sends whale, volume and price-move alerts, and places trades by text.",
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
        description: "Free to start",
      },
      featureList: [
        "Sports research by text",
        "Market finder",
        "Fair price vs market price analysis",
        "Picks with reasoning",
        "Whale, volume and price-move alerts",
        "Trades placed by text",
      ],
      publisher: {
        "@id": organizationId,
      },
      url: SITE_URL,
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

export function faqNode(items: readonly FaqEntry[], path: string) {
  return {
    "@type": "FAQPage",
    "@id": `${SITE_URL}${path}#faq`,
    url: `${SITE_URL}${path}`,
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
  }
}

export function faqPageJson(
  items: readonly FaqEntry[],
  path: string = FAQ_PATH
) {
  return jsonLd({
    "@context": "https://schema.org",
    ...faqNode(items, path),
  })
}

export function articleNode(page: {
  headline: string
  description: string
  path: string
}) {
  return {
    "@type": "Article",
    "@id": `${SITE_URL}${page.path}#article`,
    headline: page.headline,
    description: page.description,
    datePublished: CONTENT_DATE,
    dateModified: CONTENT_DATE,
    author: { "@id": organizationId },
    publisher: { "@id": organizationId },
    mainEntityOfPage: `${SITE_URL}${page.path}`,
    url: `${SITE_URL}${page.path}`,
  }
}

export function howToNode(page: {
  name: string
  description: string
  path: string
  steps: readonly { name: string; text: string }[]
}) {
  return {
    "@type": "HowTo",
    "@id": `${SITE_URL}${page.path}#howto`,
    name: page.name,
    description: page.description,
    step: page.steps.map((step, index) => ({
      "@type": "HowToStep",
      position: index + 1,
      name: step.name,
      text: step.text,
      url: `${SITE_URL}${page.path}#step-${index + 1}`,
    })),
  }
}

export function breadcrumbNode(
  path: string,
  items: readonly { name: string; path: string }[]
) {
  return {
    "@type": "BreadcrumbList",
    "@id": `${SITE_URL}${path}#breadcrumb`,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  }
}

export function itemListNode(
  path: string,
  items: readonly { name: string; url: string }[]
) {
  return {
    "@type": "ItemList",
    "@id": `${SITE_URL}${path}#list`,
    itemListOrder: "https://schema.org/ItemListOrderAscending",
    numberOfItems: items.length,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      url: item.url,
    })),
  }
}

export function graphJson(nodes: readonly object[]) {
  return jsonLd({
    "@context": "https://schema.org",
    "@graph": nodes,
  })
}

export function softwareApplicationReference() {
  return {
    "@type": "SoftwareApplication",
    "@id": applicationId,
  }
}

export { CANONICAL_COPY }

function jsonLd(data: unknown) {
  return JSON.stringify(data).replace(/</g, "\\u003c")
}
