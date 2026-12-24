import { DEFAULT_LOCALE, localeInfo, localizePath, type LocaleCode } from './config'

/**
 * Translations are keyed by the English text itself, so page components stay
 * plain English and anything not yet translated simply shows in English.
 * One language is active per page load; switching language is a navigation.
 */
export type Dictionary = Record<string, string>

let locale: LocaleCode = DEFAULT_LOCALE
let dictionary: Dictionary = {}
let onMissing: ((text: string) => void) | null = null

const SITE = 'https://frothycarwash.com'

export function setLocale(code: LocaleCode, dict: Dictionary): void {
  locale = code
  dictionary = dict
}

export function getLocale(): LocaleCode {
  return locale
}

/** Used by the build to report text that has no translation. */
export function setMissingHandler(handler: ((text: string) => void) | null): void {
  onMissing = handler
}

const NUMBER = /\d+(?:[.,]\d+)*/g

function lookup(text: string): string | undefined {
  const exact = dictionary[text]
  if (exact !== undefined) return exact
  // Text built around a changing number ("Sign Up Online — $119/mo") is stored
  // once, with {0}, {1}... in place of the numbers.
  const numbers = text.match(NUMBER)
  if (!numbers) return undefined
  let i = 0
  const template = dictionary[text.replace(NUMBER, () => `{${i++}}`)]
  return template?.replace(/\{(\d+)\}/g, (_, n) => numbers[Number(n)])
}

// Phone numbers and numeric ranges would otherwise be reordered inside
// right-to-left text; wrap them in left-to-right isolates.
const LTR_RUN = /\+?\(?\d{3}\)?[ -]\d{3}-\d{4}|\$?\d[\d:.,]*(?:\s?[–-]\s?\$?\d[\d:.,]*)+%?/g

function isolate(text: string): string {
  if (localeInfo(locale).dir !== 'rtl' || text.includes('\u2066')) return text
  return text.replace(LTR_RUN, '\u2066$&\u2069')
}

function translateOrUndefined(text: string): string | undefined {
  const core = text.trim()
  if (!core) return text
  const found = lookup(core)
  if (found === undefined) return undefined
  const start = text.indexOf(core)
  return text.slice(0, start) + isolate(found) + text.slice(start + core.length)
}

export function t(text: string): string {
  if (locale === DEFAULT_LOCALE) return text
  const found = translateOrUndefined(text)
  if (found !== undefined) return found
  if (onMissing && /\p{L}{2}/u.test(text)) onMissing(text.trim())
  return isolate(text)
}

const isText = (node: unknown): node is string | number => typeof node === 'string' || typeof node === 'number'

/** Translates the text in a JSX children value, leaving elements alone. */
export function translateChildren(children: unknown): unknown {
  if (typeof children === 'string') return t(children)
  if (!Array.isArray(children)) return children
  const out: unknown[] = []
  let i = 0
  while (i < children.length) {
    if (!isText(children[i])) {
      out.push(children[i++])
      continue
    }
    const run: (string | number)[] = []
    while (i < children.length && isText(children[i])) run.push(children[i++] as string | number)
    // "Call {PHONE}" arrives in pieces; prefer translating the whole phrase.
    const whole = run.length > 1 ? translateOrUndefined(run.join('')) : undefined
    if (whole !== undefined) out.push(whole)
    else out.push(...run.map((part) => (typeof part === 'string' ? t(part) : part)))
  }
  return out
}

/** Translates human-readable values in structured data (FAQ, breadcrumbs). */
export function translateSchema(node: unknown): unknown {
  if (Array.isArray(node)) return node.map(translateSchema)
  if (!node || typeof node !== 'object') return node
  return Object.fromEntries(
    Object.entries(node).map(([key, value]) => {
      if (typeof value !== 'string') return [key, translateSchema(value)]
      if (key === 'name' || key === 'text') return [key, t(value).replace(/[\u2066\u2069]/g, '')]
      if (key === 'item' && value.startsWith(`${SITE}/`)) {
        return [key, SITE + localizePath(value.slice(SITE.length), locale)]
      }
      return [key, value]
    }),
  )
}
