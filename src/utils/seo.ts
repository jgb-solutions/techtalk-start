import { SITE_NAME, SITE_URL, X_HANDLE } from "./constants"

/** Site-wide fallback share image (og:image / twitter:image). */
export const DEFAULT_OG_IMAGE = `${SITE_URL}/assets/images/grunged-mockup.jpg`

export type SeoArgs = {
  /** Page title (also used for og:title and twitter:title). */
  title: string
  /** Meta description (also used for og:description and twitter:description). */
  description: string
  /** Canonical path on this site, e.g. "/", "/kontak" or "/epizod/abc". */
  path: string
  /** Absolute og:image / twitter:image URL. */
  image?: string
  /** Open Graph type ("website", "article", "profile", …). */
  type?: string
}

/**
 * Builds the per-page `<head>` tags: title, meta description, canonical link,
 * Open Graph and Twitter cards. Returns `{ meta, links }` for a TanStack Start
 * route's `head`.
 *
 * Open Graph tags use `property` (not `name`) so social scrapers read them.
 */
export function seo({ title, description, path, image = DEFAULT_OG_IMAGE, type = "website" }: SeoArgs) {
  const url = `${SITE_URL}${path}`
  const meta = [
    { title },
    { name: "description", content: description },
    { property: "og:type", content: type },
    { property: "og:site_name", content: SITE_NAME },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:url", content: url },
    { property: "og:image", content: image },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: image },
    { name: "twitter:creator", content: `@${X_HANDLE}` },
    { name: "twitter:site", content: `@${X_HANDLE}` },
  ]
  const links = [{ rel: "canonical", href: url }]
  return { meta, links }
}
