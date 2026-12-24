import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.tsx'
import { initializeConversionTracking } from './lib/conversionTracking.ts'
import { langTag, localeBase, localeFromPath, localeInfo } from './i18n/config.ts'
import { loadDictionary } from './i18n/load.ts'
import { setLocale } from './i18n/translate.ts'

initializeConversionTracking()

async function start() {
  const locale = localeFromPath(window.location.pathname)
  document.documentElement.lang = langTag(locale)
  document.documentElement.dir = localeInfo(locale).dir
  try {
    setLocale(locale, await loadDictionary(locale))
  } catch (err) {
    // A failed download must not leave the visitor without a working site.
    console.error('Could not load translations, showing English:', err)
  }

  createRoot(document.getElementById('root')!).render(
    <StrictMode>
      <BrowserRouter basename={localeBase(locale) || '/'}>
        <App />
      </BrowserRouter>
    </StrictMode>,
  )
}

void start()
