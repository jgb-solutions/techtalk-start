// One-off migration: copies every image referenced in src/data.ts from the old
// storage bucket into public/images/, plus WebP versions sized for display.
// Run: bun scripts/fetch-images.ts
import { mkdir } from "node:fs/promises"
import { episodes, speakers } from "../src/data"

const BUCKET = "https://q1f3.c18.e2-5.dev/techtalk"
const OUT = new URL("../public/images/", import.meta.url).pathname

type Job = {
  collectionId: string
  id: string
  field: string
  dir: "episodes" | "speakers"
  // WebP display bounds: 640 wide thumbnails; speaker photos fit inside 256x256 (Bun.Image has no crop)
  size: { width: number; height?: number }
}

const jobs: Job[] = [
  ...episodes.map((e) => ({
    collectionId: e.collectionId, id: e.id, field: e.image, dir: "episodes" as const,
    size: { width: 640 },
  })),
  ...speakers.map((s) => ({
    collectionId: s.collectionId, id: s.id, field: s.image, dir: "speakers" as const,
    size: { width: 256, height: 256 },
  })),
]

// Same naming as src/utils/files.ts: <record id>-image.<ext> and <record id>-image.webp
const extOf = (field: string) => field.split(".").pop()!.toLowerCase()

let copied = 0
let bytes = 0
const failed: string[] = []

for (const job of jobs) {
  const url = `${BUCKET}/${job.collectionId}/${job.id}/${job.field}`
  const base = `${OUT}${job.dir}/${job.id}-image`
  try {
    await mkdir(`${OUT}${job.dir}`, { recursive: true })
    const res = await fetch(url)
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    const original = new Uint8Array(await res.arrayBuffer())
    await Bun.write(`${base}.${extOf(job.field)}`, original)
    bytes += original.byteLength
    copied++

    if (typeof Bun.Image === "function") {
      const { width, height } = job.size
      const img = new Bun.Image(original)
      const resized = height
        ? img.resize(width, height, { fit: "inside", withoutEnlargement: true })
        : img.resize(width, undefined, { fit: "inside", withoutEnlargement: true })
      const webp = await resized.webp({ quality: 82 }).bytes()
      await Bun.write(`${base}.webp`, webp)
      bytes += webp.byteLength
      copied++
    }
    console.log(`ok   ${job.dir}/${job.id}`)
  } catch (error) {
    failed.push(url)
    console.error(`FAIL ${url}: ${error}`)
  }
}

console.log(`\n${copied} files, ${(bytes / 1024 / 1024).toFixed(2)} MB, ${failed.length} failed`)
if (failed.length) process.exit(1)
