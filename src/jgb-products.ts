import snapshot from './jgb-products.json'

/**
 * JGB Solutions' products, for the "More from JGB Solutions" links. The list itself lives in the
 * jgb-solutions repo and is published at PRODUCTS_FEED_URL; scripts/sync-products.ts
 * refreshes the copy in jgb-products.json before each website build (keeping the last copy if the
 * feed can't be reached), so a new product appears here on the next build.
 */
export const PRODUCTS_FEED_URL = 'https://jgb.solutions/products.json'

const KINDS = ['web-app', 'game', 'media'] as const
export type JgbProductKind = (typeof KINDS)[number]

export type JgbProduct = {
  id: string
  name: string
  tagline: string
  url: string
  kind: JgbProductKind
  /** The footer column it's listed under ("Entertainment", "Games"…). */
  category: string
  /** Its square icon on jgb.solutions, or null; the build copies it into public/ (iconPath). */
  icon: string | null
}

/** Columns for products from an older feed without categories. */
const KIND_CATEGORY: Record<JgbProductKind, string> = { 'web-app': 'Apps', game: 'Games', media: 'Media' }

const isRecord = (value: unknown): value is Record<string, unknown> => typeof value === 'object' && value !== null
const isKind = (value: unknown): value is JgbProductKind => KINDS.some((kind) => kind === value)

function nonEmptyString(record: Record<string, unknown>, key: string): string {
  const value = record[key]
  if (typeof value !== 'string' || value.trim() === '') throw new Error(`products feed: "${key}" must be a non-empty string`)
  return value
}

/** Checks a products feed (version 1) and returns its products. Throws if anything is off. */
export function parseProductsFeed(feed: unknown): JgbProduct[] {
  if (!isRecord(feed) || feed.version !== 1 || !Array.isArray(feed.products)) {
    throw new Error('products feed: expected { version: 1, products: [...] }')
  }
  return feed.products.map((item: unknown) => {
    if (!isRecord(item)) throw new Error('products feed: each product must be an object')
    const url = nonEmptyString(item, 'url')
    if (!url.startsWith('https://')) throw new Error(`products feed: "${url}" isn't an https URL`)
    if (!isKind(item.kind)) throw new Error(`products feed: unknown kind "${String(item.kind)}"`)
    const icon = typeof item.icon === 'string' && /^https:\/\/.+\.(svg|png)$/.test(item.icon) ? item.icon : null
    return {
      id: nonEmptyString(item, 'id'),
      name: nonEmptyString(item, 'name'),
      tagline: nonEmptyString(item, 'tagline'),
      url,
      kind: item.kind,
      category: typeof item.category === 'string' && item.category.trim() ? item.category : KIND_CATEGORY[item.kind],
      icon,
    }
  })
}

export const JGB_PRODUCTS: readonly JgbProduct[] = parseProductsFeed(snapshot)

/** Where the build saved a product's icon (scripts/sync-products.ts), or null. */
export function iconPath(product: Pick<JgbProduct, 'id' | 'icon'>): string | null {
  const ext = product.icon?.match(/\.(svg|png)$/)?.[1]
  return ext ? `/jgb-products/${product.id}.${ext}` : null
}

/** Products grouped by category, in the order categories first appear in the feed. */
export function byCategory(products: readonly JgbProduct[]): { category: string; products: JgbProduct[] }[] {
  const groups = new Map<string, JgbProduct[]>()
  for (const product of products) groups.set(product.category, [...(groups.get(product.category) ?? []), product])
  return [...groups].map(([category, items]) => ({ category, products: items }))
}

/** Every JGB product except the one showing the list. */
export const otherJgbProducts = (currentId: string) => JGB_PRODUCTS.filter((product) => product.id !== currentId)

/**
 * One of our mobile apps from the feed's optional `apps` list: the "Apps" section, next to the
 * websites in `products` (owner, 2026-12-12). Only apps live in a store are listed, each linked to
 * its website by `product`. The footer shows the Google Play ones.
 */
export type JgbStoreApp = {
  id: string
  /** The id of its website in `products` (its icon is saved under that id, see iconPath). */
  product: string
  name: string
  /** In English; `taglines` has other languages (`appTagline` picks one). */
  tagline: string
  taglines: Record<string, string>
  icon: string | null
  /** Its store pages, in the order to show their badges: at least one (apps with none are left out). */
  stores: JgbAppStoreLink[]
}

/** A store an app can be listed in; unknown stores in the feed are left out. */
export type JgbAppStore = 'googlePlay' | 'appStore' | 'galaxyStore' | 'amazonAppstore'
export type JgbAppStoreLink = { store: JgbAppStore; url: string }

/** The start of a real app page on each store; a link elsewhere is dropped. */
const APP_STORE_PREFIXES: Readonly<Record<JgbAppStore, readonly string[]>> = {
  googlePlay: ['https://play.google.com/store/apps/details?id='],
  appStore: ['https://apps.apple.com/'],
  galaxyStore: ['https://galaxystore.samsung.com/detail/'],
  amazonAppstore: ['https://www.amazon.com/dp/', 'https://www.amazon.com/gp/mas/dl/android?p='],
}

/** Our Google Play developer page, "All our apps". */
export const PLAY_DEVELOPER_URL = 'https://play.google.com/store/apps/developer?id=JGB+Solutions'

const startsWith = (value: unknown, prefix: string) => (typeof value === 'string' && value.startsWith(prefix) ? value : null)

/** An app's `stores`: known stores with a real store page, each once, in feed order. */
function parseStores(value: unknown): JgbAppStoreLink[] {
  if (!Array.isArray(value)) return []
  const stores: JgbAppStoreLink[] = []
  for (const item of value.slice(0, 16)) {
    if (!isRecord(item) || typeof item.store !== 'string' || !Object.hasOwn(APP_STORE_PREFIXES, item.store)) continue
    const store = item.store as JgbAppStore
    if (stores.some((s) => s.store === store)) continue
    const url = APP_STORE_PREFIXES[store].map((prefix) => startsWith(item.url, prefix)).find(Boolean)
    if (url) stores.push({ store, url })
  }
  return stores
}

const text = (value: unknown, max: number) => (typeof value === 'string' && value.trim() !== '' ? value.trim().slice(0, max) : null)
const ID = /^[a-z0-9][a-z0-9-]*$/

/**
 * Reads the feed's optional `apps` list. Never throws: an older feed without it gives [], and an app
 * with a bad field, a repeated id or no store left is left out (unknown stores, a repeated store
 * and links outside that store's own app pages are dropped), so the websites always still show.
 */
export function parseApps(feed: unknown): JgbStoreApp[] {
  if (!isRecord(feed) || !Array.isArray(feed.apps)) return []
  const seen = new Set<string>()
  const apps: JgbStoreApp[] = []
  for (const item of feed.apps.slice(0, 50)) {
    if (!isRecord(item)) continue
    const id = text(item.id, 64)
    const product = text(item.product, 64)
    const name = text(item.name, 80)
    const tagline = text(item.tagline, 160)
    if (!id || !product || !name || !tagline || !ID.test(id) || !ID.test(product) || seen.has(id)) continue
    const stores = parseStores(item.stores)
    if (stores.length === 0) continue
    const taglines: Record<string, string> = {}
    if (isRecord(item.taglines)) {
      for (const [code, value] of Object.entries(item.taglines).slice(0, 16)) {
        const t = text(value, 160)
        if (/^[a-z]{2,3}$/.test(code) && t) taglines[code] = t
      }
    }
    const icon = typeof item.icon === 'string' && /^https:\/\/.+\.(svg|png)$/.test(item.icon) ? item.icon : null
    seen.add(id)
    apps.push({ id, product, name, tagline, taglines, icon, stores })
  }
  return apps
}

export const JGB_APPS: readonly JgbStoreApp[] = parseApps(snapshot)

/** Every app except the one belonging to the product showing the list. */
export const otherJgbApps = (currentId: string) => JGB_APPS.filter((app) => app.product !== currentId)

/** An app's tagline in `lang` ("fr"), else the English one. */
export const appTagline = (app: Pick<JgbStoreApp, 'tagline' | 'taglines'>, lang: string) =>
  (Object.hasOwn(app.taglines, lang) ? app.taglines[lang] : undefined) ?? app.tagline

/** Where the build saved an app's icon: its website's icon file (same feed icon). */
export const appIconPath = (app: Pick<JgbStoreApp, 'product' | 'icon'>) => iconPath({ id: app.product, icon: app.icon })
