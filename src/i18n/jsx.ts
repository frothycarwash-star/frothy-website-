import { DEFAULT_LOCALE, localizePath } from './config'
import { getLocale, t, translateChildren, translateSchema } from './translate'

type Props = Record<string, unknown>

const TEXT_PROPS = ['alt', 'title', 'placeholder', 'aria-label'] as const

/** Applies the active language to an element's props as it is created. */
export function localizeProps(type: unknown, props: Props): Props {
  const locale = getLocale()
  if (locale === DEFAULT_LOCALE || type === 'style') return props
  if (type === 'script') return localizeScript(props)

  const next: Props = { ...props }
  if ('children' in props) next.children = translateChildren(props.children)
  // Our own components hand these props down to an element, where they are
  // translated; library components (<Link>) only ever receive an aria-label.
  for (const name of typeof type === 'string' ? TEXT_PROPS : (['aria-label'] as const)) {
    const value = props[name]
    if (typeof value === 'string') next[name] = t(value)
  }
  // Plain <a href="/services"> links bypass the router's language prefix.
  // Paths with a file extension (/llms.txt) are shared by every language.
  const href = props.href
  if (type === 'a' && typeof href === 'string' && !props.hrefLang && /^\/(?!\/)[^.]*$/.test(href)) {
    next.href = localizePath(href, locale)
  }
  return next
}

function localizeScript(props: Props): Props {
  if (props.type !== 'application/ld+json') return props
  const inner = props.dangerouslySetInnerHTML as { __html: string } | undefined
  const source = inner?.__html ?? props.children
  if (typeof source !== 'string') return props
  const next: Props = { ...props }
  delete next.children
  next.dangerouslySetInnerHTML = { __html: JSON.stringify(translateSchema(JSON.parse(source))) }
  return next
}
