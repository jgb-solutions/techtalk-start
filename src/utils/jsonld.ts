import { SITE_NAME, SITE_URL } from "./constants"

/**
 * JSON-LD structured data builders. Each returns a plain object that TanStack
 * Router renders inside `<script type="application/ld+json">` with the content
 * HTML-escaped automatically (see `jsonLd`), so page data is never injected raw.
 */

export type BreadcrumbItem = { name: string; path: string }

/** BreadcrumbList for inner pages (home is always the first item). */
export function breadcrumbJsonLd(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  }
}

/** WebSite for the home page. */
export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_NAME,
    url: SITE_URL,
    description: "Pòdkas teknoloji an kreyòl ayisyen.",
    inLanguage: "ht",
  }
}

/** The publisher behind Tech Talk. */
export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "JGB Solutions",
    url: "https://jgb.solutions",
    logo: `${SITE_URL}/assets/images/techtalk-logo@4x.png`,
  }
}

export type VideoObjectArgs = {
  name: string
  description: string
  thumbnailUrl: string
  /** ISO date/time of publication. */
  uploadDate: string
  embedUrl?: string
  url?: string
}

/** VideoObject for an episode detail page (the episode's YouTube video). */
export function videoObjectJsonLd({ name, description, thumbnailUrl, uploadDate, embedUrl, url }: VideoObjectArgs) {
  return {
    "@context": "https://schema.org",
    "@type": "VideoObject",
    name,
    description,
    thumbnailUrl,
    uploadDate,
    ...(embedUrl ? { embedUrl } : {}),
    ...(url ? { url } : {}),
  }
}

export type PersonArgs = { name: string; url: string; image: string }

/** Person for a speaker detail page. */
export function personJsonLd({ name, url, image }: PersonArgs) {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name,
    url,
    image,
  }
}

/** Wraps a JSON-LD object into a TanStack Router meta descriptor (auto-escaped on render). */
export function jsonLd<T extends object>(script: T) {
  return { "script:ld+json": script }
}
