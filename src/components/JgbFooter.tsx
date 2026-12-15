import { appIconPath, appTagline, byCategory, iconPath, otherJgbApps, otherJgbProducts, PLAY_DEVELOPER_URL } from '~/jgb-products'
import { JgbSolutionsLogo } from './JgbSolutionsLogo'

/**
 * "Plis nan JGB Solutions" (the company's other products by category, each as its icon and name,
 * framed on three sides) and "Yon pwodwi JGB Solutions", like every JGB product. The list comes
 * from jgb.solutions/products.json, saved at build time (scripts/sync-products.ts).
 */
export default function JgbFooter() {
  const apps = otherJgbApps('techtalk').flatMap((app) => {
    const link = app.stores.find((store) => store.store === 'googlePlay')
    return link ? [{ app, url: link.url }] : []
  })
  return (
    <div className="border-t border-white/10 px-4 pb-8">
      <nav aria-labelledby="footer-jgb" className="mx-auto mb-10 max-w-4xl rounded-b-2xl border-x border-b border-white/15 px-4 pt-8 pb-8 sm:px-6">
        <h2 id="footer-jgb" className="mb-6 text-center text-[11px] font-semibold uppercase tracking-[0.2em] text-white/60">
          Plis nan JGB Solutions
        </h2>
        <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-4 sm:gap-x-8">
          {byCategory(otherJgbProducts('techtalk')).map(({ category, products }) => (
            <div key={category}>
              <h3 className="mb-3 text-xs font-semibold text-white/60">{category}</h3>
              <ul className="space-y-3">
                {products.map((product) => {
                  const icon = iconPath(product)
                  return (
                    <li key={product.id}>
                      <a
                        href={product.url}
                        target="_blank"
                        rel="noopener"
                        title={product.tagline}
                        className="group inline-flex items-center gap-2 text-sm font-semibold text-white/90 hover:text-tt-yellow"
                      >
                        {icon ? (
                          <img src={icon} alt="" width={20} height={20} loading="lazy" className="size-5 shrink-0 rounded" />
                        ) : (
                          <span aria-hidden="true" className="size-5 shrink-0 rounded bg-white/10" />
                        )}
                        {product.name}
                      </a>
                    </li>
                  )
                })}
              </ul>
            </div>
          ))}
        </div>
        {/* Aplikasyon nou yo sou Google Play, from the feed's apps list (a new app joins on the next build): icon, name,
            tagline and Google's official badge, unchanged (public/badges; Google has none in Kreyòl, so the English one).
            The PNG carries Google's clear space, so 48 px of image is a badge over Google's 28 px minimum. Hidden when there are none. */}
        {apps.length > 0 && (
          <section aria-labelledby="footer-jgb-apps" className="mt-8 border-t border-white/15 pt-8">
            <h3 id="footer-jgb-apps" className="mb-4 text-center text-[11px] font-semibold uppercase tracking-[0.2em] text-white/60">
              Aplikasyon nou yo sou Google Play
            </h3>
            <ul className="grid gap-3 sm:grid-cols-2">
              {apps.map(({ app, url }) => {
                const icon = appIconPath(app)
                return (
                  <li key={app.id} className="flex min-w-0 items-start gap-4 rounded-2xl border border-white/15 bg-white/5 p-4">
                    {icon ? (
                      <img src={icon} alt="" width={48} height={48} loading="lazy" className="size-12 shrink-0 rounded-xl" />
                    ) : (
                      <span aria-hidden="true" className="size-12 shrink-0 rounded-xl bg-white/10" />
                    )}
                    <div className="min-w-0">
                      <p className="font-bold text-white">{app.name}</p>
                      <p className="mt-0.5 text-xs text-white/60">{appTagline(app, 'en')}</p>
                      <a href={url} target="_blank" rel="noopener noreferrer" className="mt-2 block w-fit rounded-lg transition-opacity hover:opacity-90">
                        <img
                          src="/badges/google-play-en.png"
                          alt={`Telechaje ${app.name} sou Google Play`}
                          width={646}
                          height={250}
                          loading="lazy"
                          decoding="async"
                          className="block h-12 w-auto max-w-none"
                        />
                      </a>
                    </div>
                  </li>
                )
              })}
            </ul>
            <a
              href={PLAY_DEVELOPER_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mx-auto mt-4 flex min-h-11 w-fit items-center text-sm font-semibold text-white/90 underline underline-offset-4 hover:text-tt-yellow"
            >
              Tout aplikasyon nou yo
            </a>
            <p className="mt-1 text-center text-[11px] text-white/60">Google Play ak logo Google Play se mak komèsyal Google LLC.</p>
          </section>
        )}
      </nav>
      <a
        href="https://jgb.solutions"
        target="_blank"
        rel="noopener"
        aria-label="Yon pwodwi JGB Solutions"
        className="group mx-auto flex w-fit flex-col items-center gap-2 transition-opacity hover:opacity-90"
      >
        <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/60">Yon pwodwi</span>
        <JgbSolutionsLogo className="h-6 w-auto" />
      </a>
    </div>
  )
}
