import type { LocaleCode } from './config'
import type { Dictionary } from './translate'

// Each dictionary is its own chunk, so visitors only download their language.
const loaders: Partial<Record<LocaleCode, () => Promise<{ default: Dictionary }>>> = {
  es: () => import('./locales/es.json'),
  pt: () => import('./locales/pt.json'),
  ru: () => import('./locales/ru.json'),
  he: () => import('./locales/he.json'),
}

export async function loadDictionary(code: LocaleCode): Promise<Dictionary> {
  return (await loaders[code]?.())?.default ?? {}
}
