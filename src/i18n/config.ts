/** Languages the site is published in. English lives at `/`, the rest at `/<code>/`. */
export const LOCALES = [
  { code: 'en', name: 'English', ogLocale: 'en_US', dir: 'ltr' },
  { code: 'es', name: 'Español', ogLocale: 'es_US', dir: 'ltr' },
  { code: 'pt', name: 'Português', hreflang: 'pt-BR', ogLocale: 'pt_BR', dir: 'ltr' },
  { code: 'ru', name: 'Русский', ogLocale: 'ru_RU', dir: 'ltr' },
  { code: 'he', name: 'עברית', ogLocale: 'he_IL', dir: 'rtl' },
] as const

export type LocaleInfo = { code: string; name: string; ogLocale: string; dir: 'ltr' | 'rtl'; hreflang?: string }
export type LocaleCode = (typeof LOCALES)[number]['code']

export const DEFAULT_LOCALE: LocaleCode = 'en'

export function localeInfo(code: LocaleCode): LocaleInfo {
  return LOCALES.find((l) => l.code === code) ?? LOCALES[0]
}

/** The language tag used in <html lang> and hreflang. */
export function langTag(code: LocaleCode): string {
  return localeInfo(code).hreflang ?? code
}

export function localeFromPath(pathname: string): LocaleCode {
  const first = pathname.split('/')[1]
  return LOCALES.find((l) => l.code === first)?.code ?? DEFAULT_LOCALE
}

/** Router basename for a language: '' for English, '/es' for Spanish, and so on. */
export function localeBase(code: LocaleCode): string {
  return code === DEFAULT_LOCALE ? '' : `/${code}`
}

/** '/services' -> '/es/services'; '/' -> '/es'. `path` never includes a language prefix. */
export function localizePath(path: string, code: LocaleCode): string {
  const base = localeBase(code)
  if (!base) return path
  return path === '/' ? base : `${base}${path}`
}
