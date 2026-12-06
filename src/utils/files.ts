import { SITE_URL } from "./constants"

// Images are self-hosted in public/images/<episodes|speakers>/ (see scripts/fetch-images.ts):
// the original as <id>-image.<ext>, and a display-sized WebP as <id>-image.webp.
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

/** Site-relative path of the display-sized WebP, e.g. /images/episodes/abc-image.webp */
export const getWebpUrl = (ref: FileRef) => `${basePath(ref)}.webp`

/** Absolute URL for og:image and twitter:image. */
export const getAbsoluteUrl = (path: string) => `${SITE_URL}${path}`
