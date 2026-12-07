import dayjs from 'dayjs'
import clx from 'classnames'

export { clx }

export const formatTitle = (title: string): string[] => {
  return title.split(':')
}

export const getYouTubeIdFromUrl = (url: string) => {
  const regex = /(?:https?:\/\/)?(?:www\.)?(?:youtube\.com\/(?:[^/\n\s]+\/\S+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([a-zA-Z0-9_-]{11})/
  const match = url.match(regex)

  return match ? match[1] : null
}

export const itHas = (val: unknown): boolean => !!val

export const getSpeakerNickname = ({ name, nickname }: { name: string, nickname?: string }) => nickname || name.split(' ')[0]

/** Named HTML entities used across the CMS content, mapped to their characters. */
const NAMED_ENTITIES: Record<string, string> = {
  amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ',
  egrave: 'è', eacute: 'é', Egrave: 'È', Eacute: 'É',
  agrave: 'à', aacute: 'á', Aacute: 'Á',
  ograve: 'ò', oacute: 'ó', ugrave: 'ù', uacute: 'ú',
  igrave: 'ì', iacute: 'í',
  ocirc: 'ô', icirc: 'î', ucirc: 'û', acirc: 'â', ecirc: 'ê',
  ccedil: 'ç', Ccedil: 'Ç', uuml: 'ü', euml: 'ë', iuml: 'ï',
  laquo: '«', raquo: '»', ldquo: '\u201C', rdquo: '\u201D', lsquo: '\u2018', rsquo: '\u2019',
  mdash: '\u2014', ndash: '\u2013', hellip: '\u2026', middot: '\u00B7', deg: '\u00B0',
  copy: '\u00A9', reg: '\u00AE', trade: '\u2122', bull: '\u2022', prime: '\u2032', Prime: '\u2033',
}

function decodeEntities(text: string): string {
  return text.replace(/&(#x?[0-9a-fA-F]+|[a-zA-Z][a-zA-Z0-9]*);/g, (match, entity: string) => {
    if (entity.startsWith('#')) {
      const code = entity[1] === 'x' || entity[1] === 'X'
        ? Number.parseInt(entity.slice(2), 16)
        : Number.parseInt(entity.slice(1), 10)
      if (Number.isNaN(code)) return match
      try {
        return String.fromCodePoint(code)
      } catch {
        return match
      }
    }
    return NAMED_ENTITIES[entity] ?? match
  })
}

/**
 * Turns CMS HTML into clean plain text for meta descriptions and JSON-LD:
 * strips tags, decodes entities, collapses whitespace and truncates.
 */
export const stripHtml = (html: string, maxLength = 160): string => {
  const withoutTags = html.replace(/<[^>]*>/g, ' ')
  const decoded = decodeEntities(withoutTags)
  const collapsed = decoded.replace(/\s+/g, ' ').trim()
  if (collapsed.length <= maxLength) return collapsed
  return `${collapsed.slice(0, maxLength).trimEnd()}\u2026`
}

export const formatDate = (date: string) => dayjs(date).format('DD/MM/YYYY')