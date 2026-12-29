import { appIconPath, appTagline, byCategory, iconPath, otherJgbApps, otherJgbProducts, PLAY_DEVELOPER_URL } from '~/jgb-products'
import { JgbSolutionsLogo } from './JgbSolutionsLogo'

/** The apps' taglines in Kreyòl, by app id (the feed has none in Kreyòl); an app not listed here shows the feed's English tagline. */
const TAGLINES_HT: Record<string, string> = {
  'jgb-tools': 'Zouti gratis pou travay chak jou',
  cinetta: 'Kote pou gade nenpòt fim oswa seri',
  musivo: 'Nenpòt chante, atis oswa albòm',
  'on-air': 'Televizyon, radyo ak podkas an dirèk',
  'top-facts': 'Top 10 lis ak vrè done',
}

/** The feed's category names in Kreyòl. */
const CATEGORIES_HT: Record<string, string> = {
  Tools: 'Zouti',
  Entertainment: 'Divètisman',
  Games: 'Jwèt',
  Reference: 'Referans',
  Podcasts: 'Podkas',
}

/**
 * "Plis nan JGB Solutions" (the company's other products by category, each as its icon and name,
 * framed on three sides) and "Yon pwodwi JGB Solutions", like every JGB product. The list comes
 * from jgb.solutions/products.json, saved at build time (scripts/sync-products.ts).
 */
export default function JgbFooter() {
  const apps = otherJgbApps('techtalk').flatMap((app) => {
    const link = app.stores.find((store) => store.store === 'googlePlay')
    const amazon = app.stores.find((store) => store.store === 'amazonAppstore')
    return link ? [{ app, url: link.url, amazonUrl: amazon?.url }] : []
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
              <h3 className="mb-3 text-xs font-semibold text-white/60">{CATEGORIES_HT[category] ?? category}</h3>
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
        {/* Aplikasyon nou yo (our apps), from the feed's apps list (a new app joins on the next build): icon, name,
            tagline and Google's official badge, unchanged (public/badges; Google has none in Kreyòl, so the English one).
            The PNG carries Google's clear space, so 48 px of image is a badge over Google's 28 px minimum. Hidden when there are none. */}
        {apps.length > 0 && (
          <section aria-labelledby="footer-jgb-apps" className="mt-8 border-t border-white/15 pt-8">
            <h3 id="footer-jgb-apps" className="mb-4 text-center text-[11px] font-semibold uppercase tracking-[0.2em] text-white/60">
              Aplikasyon nou yo
            </h3>
            <ul className="grid auto-rows-fr gap-3 sm:grid-cols-2">
              {apps.map(({ app, url, amazonUrl }) => {
                const icon = appIconPath(app)
                return (
                  <li key={app.id} className="flex min-w-0 items-center gap-3 rounded-2xl border border-white/15 bg-white/5 p-3">
                    {icon ? (
                      <img src={icon} alt="" width={44} height={44} loading="lazy" className="size-10 shrink-0 rounded-xl sm:size-11" />
                    ) : (
                      <span aria-hidden="true" className="size-10 shrink-0 rounded-xl bg-white/10 sm:size-11" />
                    )}
                    <div className="min-w-0 flex-1">
                      <p className="font-bold whitespace-nowrap text-white">{app.name}</p>
                      <p className="mt-0.5 line-clamp-2 text-xs text-white/60">{TAGLINES_HT[app.id] ?? appTagline(app, 'ht')}</p>
                    </div>
                    <div className="flex shrink-0 flex-col items-end">
                      {/* Pinned right and centred; the PNG's clear space sits over the card's padding. */}
                      <a href={url} target="_blank" rel="noopener noreferrer" className="-my-1 -mr-1.5 block shrink-0 rounded-lg transition-opacity hover:opacity-90">
                        <img
                          src="/badges/google-play-en.png"
                          alt={`Telechaje ${app.name} sou Google Play`}
                          width={646}
                          height={250}
                          loading="lazy"
                          decoding="async"
                          className="block aspect-[646/250] h-11 w-auto max-w-none sm:h-12"
                        />
                      </a>
                      {/* Amazon's official US badge, unchanged: 8 px under Google's, as tall as its visible badge and
                          ending on the same line (the margins make up for Google's PNG's own clear space). */}
                      {amazonUrl && (
                        <a href={amazonUrl} target="_blank" rel="noopener noreferrer" className="mt-[5px] mr-[1.2px] block rounded-lg transition-opacity hover:opacity-90 sm:mr-[1.9px]">
                          <img
                            src="/badges/amazon-appstore-black-256.png"
                            alt={`Telechaje ${app.name} sou Amazon Appstore`}
                            width={256}
                            height={75}
                            loading="lazy"
                            decoding="async"
                            className="block h-[30px] w-auto max-w-none sm:h-8"
                          />
                        </a>
                      )}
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
