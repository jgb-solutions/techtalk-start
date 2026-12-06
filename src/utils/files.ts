import { SITE_URL } from "./constants"

// Images are self-hosted in public/images/<episodes|speakers>/ (see scripts/fetch-images.ts)
// as <id>-image.<ext>. Pages show them through wsrv.nl (resize + WebP); og:image uses the original.
const COLLECTION_DIRS: Record<string, "episodes" | "speakers"> = {
  pbc_1033569988: "episodes",
  pbc_1636713223: "speakers",
}

type FileRef = {
  collectionId: string
  field: string
  modelId: string
}

const basePath = ({ collectionId, modelId }: FileRef) => {
  const dir = COLLECTION_DIRS[collectionId]
  if (!dir) throw new Error(`Unknown collection: ${collectionId}`)
  return `/images/${dir}/${modelId}-image`
}

/** Site-relative path of the original image, e.g. /images/episodes/abc-image.jpg */
export const getFileUrl = (ref: FileRef) =>
  `${basePath(ref)}.${ref.field.split(".").pop()!.toLowerCase()}`

/** Absolute URL for og:image and twitter:image. */
export const getAbsoluteUrl = (path: string) => `${SITE_URL}${path}`

type WsrvOptions = {
  /** Output width in CSS pixels x DPR (wsrv.nl never enlarges by default). */
  w: number
  h?: number
  /** "cover" crops to exactly w x h; "inside" keeps the whole image. */
  fit?: "cover" | "inside"
  dpr?: number
  /** WebP quality, 1-100. */
  q?: number
}

/**
 * wsrv.nl URL (free image resize/CDN) for a site-relative image path.
 * wsrv.nl fetches the self-hosted original from the site and returns a resized WebP.
 */
export const wsrvUrl = (path: string, { w, h, fit, dpr, q = 80 }: WsrvOptions) => {
  const params = new URLSearchParams({ url: getAbsoluteUrl(path), w: String(w), output: "webp", q: String(q) })
  if (h) params.set("h", String(h))
  if (fit) params.set("fit", fit)
  if (dpr) params.set("dpr", String(dpr))
  return `https://wsrv.nl/?${params}`
}

/** Episode thumbnail: 640 wide (cards render at most about 400 CSS px wide). */
export const getEpisodeImageUrl = (ref: FileRef) => wsrvUrl(getFileUrl(ref), { w: 640 })

/** Speaker photo: 256x256 square crop (rendered at 56-160 CSS px). */
export const getSpeakerImageUrl = (ref: FileRef) => wsrvUrl(getFileUrl(ref), { w: 256, h: 256, fit: "cover" })
