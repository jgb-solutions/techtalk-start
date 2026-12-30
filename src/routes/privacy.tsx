import { createFileRoute } from '@tanstack/react-router'
import Container from '~/components/Container'
import Title from '~/components/Title'
import { seo } from '~/utils/seo'
import { breadcrumbJsonLd, jsonLd } from '~/utils/jsonld'

/** Keep this true whenever the site collects, stores or shares anything new. */
const SECTIONS = [
  ['Ki moun nou ye', 'Tech Talk se yon pòdkas JGB Solutions ap jere.'],
  [
    'Sa nou kolekte, ak poukisa',
    'Nou kolekte estatistik debaz sou vizit yo pou amelyore sit la. Si w kontakte nou oswa w patisipe nan yon pwojè kominote a, nou resevwa sa w voye a, pou reponn ou epi mennen pwojè a. Pa gen fòm ni kont sou sit la.',
  ],
  ['Cookie ak aparèy ou', 'Kontni YouTube, Spotify ak Facebook ki sou sit la ka mete pwòp cookie pa yo.'],
  ['Piblisite ak estatistik', 'Nou pa mete piblisite pa nou. Nou sèvi ak estatistik Cloudflare ak Vercel.'],
  [
    'Ki moun ki resevwa done',
    'Vercel (ebèjman ak estatistik), Cloudflare, YouTube (Google), Spotify, Facebook (kòmantè) ak wsrv.nl (imaj). Yo wè adrès IP ou epi yo suiv pwòp règ pa yo.',
  ],
  ['Konbyen tan nou kenbe yo', 'Otan sa nesesè pou rezon nou kolekte yo a.'],
  ['Chwa ou ak dwa ou', 'Ou ka bloke cookie lòt sit yo nan navigatè w. Ekri nou pou wè, korije oswa efase enfòmasyon ou yo.'],
] as const

export const Route = createFileRoute('/privacy')({
  component: Kontak,
  head: () => {
    const { meta, links } = seo({
      title: 'Tech Talk: Politik Konfidansyalite',
      description:
        'Sa a se yon politik konfidansyalite pou Tech Talk, yon pòdkas sou teknoloji nan kreyòl.',
      path: '/privacy',
    })

    return {
      meta,
      links,
      scripts: [jsonLd(breadcrumbJsonLd([
        { name: 'Akèy', path: '/' },
        { name: 'Politik Konfidansyalite', path: '/privacy' },
      ]))],
    }
  },
})

function Kontak() {
  return (
    <Container>
      <Title className="text-tt-blue mb-8">
        <span className="font-thin">Tech Talk:</span>
        <span className="font-medium">Politik Konfidansyalite</span>
      </Title>

      <div className="max-w-4xl mx-auto">
        {/* Header Card */}
        <div className="bg-white rounded-2xl shadow-lg p-8 mb-8 border border-gray-100">
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-tt-blue rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>
            <h1 className="text-3xl font-bold text-gray-800 mb-2">Politik Konfidansyalite</h1>
            <p className="text-gray-600">Dènye aktyalizasyon: Desanm 29, 2026</p>
          </div>
        </div>

        {/* Content Cards */}
        <div className="space-y-6">
          {SECTIONS.map(([title, text], index) => (
            <div key={title} className="bg-white rounded-2xl shadow-lg p-8 border border-gray-100">
              <div className="flex items-center mb-4">
                <div className="w-8 h-8 bg-tt-blue rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                  <span className="text-white font-bold text-sm">{index + 1}</span>
                </div>
                <h2 className="text-2xl font-semibold text-gray-800">{title}</h2>
              </div>
              <p className="text-gray-700 leading-relaxed ml-11">{text}</p>
            </div>
          ))}

          {/* Contact Information */}
          <div className="bg-tt-yellow rounded-2xl p-8 shadow-lg">
            <div className="flex items-center mb-4">
              <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center mr-3">
                <svg className="w-4 h-4 text-tt-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
              </div>
              <h2 className="text-2xl font-semibold text-gray-800">Kontakte Nou</h2>
            </div>
            <div className="ml-11">
              <p className="text-gray-700 mb-4">
                Si w gen nenpòt kesyon sou politik konfidansyalite nou an, tanpri pa ezite pou nou kontakte:
              </p>
              <div className="bg-white rounded-lg p-4">
                <div className="flex items-center">
                  <svg className="w-5 h-5 text-tt-blue mr-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                  <a href="mailto:services@jgb.solutions" className="text-tt-blue hover:underline font-medium">
                    services@jgb.solutions
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Container>
  )
}
