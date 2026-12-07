import { SITE_NAME, SITE_URL } from "./constants"

/**
 * JSON-LD structured data builders. Each returns a plain object; `jsonLd()` turns it
 * into a route-head `scripts` entry, serialised with `<` escaped so page data
 * can never close the script tag.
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

export type PodcastEpisodeArgs = {
  name: string
  description: string
  /** Absolute image URL. */
  image: string
  /** ISO date/time of publication. */
  datePublished: string
  /** Absolute URL of the episode page. */
  url: string
  /** Absolute URL of the episode's YouTube video, when there is one. */
  videoUrl?: string
}

/** PodcastEpisode for an episode detail page, part of the Tech Talk series. */
export function podcastEpisodeJsonLd({ name, description, image, datePublished, url, videoUrl }: PodcastEpisodeArgs) {
  return {
    "@context": "https://schema.org",
    "@type": "PodcastEpisode",
    name,
    description,
    image,
    datePublished,
    url,
    inLanguage: "ht",
    partOfSeries: { "@type": "PodcastSeries", name: SITE_NAME, url: SITE_URL },
    ...(videoUrl ? { associatedMedia: { "@type": "VideoObject", name, url: videoUrl, contentUrl: videoUrl, uploadDate: datePublished } } : {}),
  }
}

export type PersonArgs = {
  name: string
  url: string
  image: string
  description?: string
  /** Profile URLs on other sites (social networks, personal site). */
  sameAs?: Array<string | null | undefined>
}

/** Person for a speaker detail page. */
export function personJsonLd({ name, url, image, description, sameAs = [] }: PersonArgs) {
  const links = sameAs.filter((link): link is string => !!link)
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name,
    url,
    image,
    ...(description ? { description } : {}),
    ...(links.length > 0 ? { sameAs: links } : {}),
  }
}

/**
 * Turns a JSON-LD object into a route-head `scripts` entry. `<`, `>`, `&` and the
 * U+2028/2029 line separators are escaped as `\uXXXX` (still valid JSON), so no
 * value can close the script tag or inject markup.
 */
export function jsonLd(data: object) {
  const json = JSON.stringify(data)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029")
  return { type: "application/ld+json", children: json }
}
