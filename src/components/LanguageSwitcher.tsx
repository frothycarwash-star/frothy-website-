import { useEffect, useRef, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { Check, ChevronDown, Globe } from 'lucide-react'
import { LOCALES, langTag, localizePath } from '../i18n/config'
import { getLocale } from '../i18n/translate'

export default function LanguageSwitcher() {
  const [open, setOpen] = useState(false)
  const root = useRef<HTMLDivElement>(null)
  const { pathname, search, hash } = useLocation()
  const current = getLocale()

  useEffect(() => {
    if (!open) return
    const onPointer = (e: PointerEvent) => {
      if (!root.current?.contains(e.target as Node)) setOpen(false)
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('pointerdown', onPointer)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onPointer)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <div ref={root} className="relative">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        aria-label="Change language"
        className="inline-flex items-center gap-1.5 p-2 text-sm font-medium uppercase text-white/80 hover:text-frothy-yellow transition-colors"
      >
        <Globe className="w-4 h-4" />
        {current}
        <ChevronDown className={`w-3.5 h-3.5 transition-transform ${open ? 'rotate-180' : ''}`} />
      </button>
      {open && (
        <ul className="absolute end-0 top-full mt-2 min-w-[11rem] rounded-xl bg-white py-2 shadow-frothy-lg">
          {LOCALES.map(({ code, name }) => (
            <li key={code}>
              {/* Full navigation: the page reloads in the chosen language. */}
              <a
                href={localizePath(pathname, code) + search + hash}
                hrefLang={langTag(code)}
                lang={langTag(code)}
                aria-current={code === current ? 'true' : undefined}
                className="flex items-center justify-between px-4 py-2.5 text-sm font-medium text-frothy-navy hover:bg-frothy-foam transition-colors"
              >
                {name}
                {code === current && <Check className="w-4 h-4 text-frothy-blue" />}
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
