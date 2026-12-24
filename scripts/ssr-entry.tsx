import { renderToStaticMarkup } from 'react-dom/server'
import { StaticRouter } from 'react-router'
import { langTag, localeBase, localeInfo, localizePath, LOCALES, type LocaleCode } from '../src/i18n/config'
import { loadDictionary } from '../src/i18n/load'
import { getLocale, setLocale, setMissingHandler, t } from '../src/i18n/translate'
import PrivacyPolicy from '../src/pages/PrivacyPolicy'
import SEOLandingPage from '../src/pages/SEOLandingPage'
import { seoPages } from '../src/data/seoPages'
import LocationPage from '../src/pages/LocationPage'
import { locationPages } from '../src/data/locationPages'
import Home from '../src/pages/Home'
import Services from '../src/pages/Services'
import Ceramic from '../src/pages/Ceramic'
import Memberships from '../src/pages/Memberships'
import About from '../src/pages/About'
import Contact from '../src/pages/Contact'
import Gallery from '../src/pages/Gallery'
import AreasWeServe from '../src/pages/AreasWeServe'
import PaintCorrection from '../src/pages/PaintCorrection'
import PetHairRemoval from '../src/pages/PetHairRemoval'
import SmokeOdorRemoval from '../src/pages/SmokeOdorRemoval'
import EngineBayCleaning from '../src/pages/EngineBayCleaning'
import HeadlightRestoration from '../src/pages/HeadlightRestoration'
import CarWashFortLauderdale from '../src/pages/CarWashFortLauderdale'
import CarWashDavie from '../src/pages/CarWashDavie'
import CarWashCooperCity from '../src/pages/CarWashCooperCity'
import CarWashSunnyIsles from '../src/pages/CarWashSunnyIsles'
import CarWashNorthMiamiBeach from '../src/pages/CarWashNorthMiamiBeach'

export { langTag, localeInfo, localizePath, LOCALES, t }

/** Switches every later render to a language. Untranslated text goes to `missing`. */
export async function useLocale(code: LocaleCode, missing: Set<string>) {
  const dictionary = await loadDictionary(code)
  const translated = new Set(Object.values(dictionary))
  setLocale(code, dictionary)
  setMissingHandler((text) => {
    if (!translated.has(text)) missing.add(text)
  })
}

function render(path: string, page: React.ReactNode): string {
  const base = localeBase(getLocale())
  return renderToStaticMarkup(
    <StaticRouter basename={base || '/'} location={localizePath(path, getLocale())}>
      {page}
    </StaticRouter>
  )
}

export function renderSeoPage(key: string): string {
  const data = (seoPages as Record<string, typeof seoPages.handCarWash>)[key]
  return render(data.slug, <SEOLandingPage data={data} />)
}

export function renderLocationPage(key: string): string {
  const data = (locationPages as Record<string, typeof locationPages.hallandaleBeach>)[key]
  return render(data.slug, <LocationPage data={data} />)
}

const corePages: Record<string, { Component: () => JSX.Element; path: string }> = {
  home: { Component: Home, path: '/' },
  services: { Component: Services, path: '/services' },
  ceramic: { Component: Ceramic, path: '/ceramic' },
  memberships: { Component: Memberships, path: '/memberships' },
  about: { Component: About, path: '/about' },
  contact: { Component: Contact, path: '/contact' },
  gallery: { Component: Gallery, path: '/gallery' },
  'privacy-policy': { Component: PrivacyPolicy, path: '/privacy-policy' },
  'areas-we-serve': { Component: AreasWeServe, path: '/areas-we-serve' },
}

export function renderCorePage(key: string): string {
  const entry = corePages[key]
  const { Component } = entry
  return render(entry.path, <Component />)
}

const newServicePages: Record<string, { Component: () => JSX.Element; path: string }> = {
  paintCorrection: { Component: PaintCorrection, path: '/paint-correction-hollywood-fl' },
  petHairRemoval: { Component: PetHairRemoval, path: '/pet-hair-removal-hollywood-fl' },
  smokeOdorRemoval: { Component: SmokeOdorRemoval, path: '/smoke-odor-removal-hollywood-fl' },
  engineBayCleaning: { Component: EngineBayCleaning, path: '/engine-bay-cleaning-hollywood-fl' },
  headlightRestoration: { Component: HeadlightRestoration, path: '/headlight-restoration-hollywood-fl' },
  carWashFortLauderdale: { Component: CarWashFortLauderdale, path: '/car-wash-fort-lauderdale-fl' },
  carWashDavie: { Component: CarWashDavie, path: '/car-wash-davie-fl' },
  carWashCooperCity: { Component: CarWashCooperCity, path: '/car-wash-cooper-city-fl' },
  carWashSunnyIsles: { Component: CarWashSunnyIsles, path: '/car-wash-sunny-isles-fl' },
  carWashNorthMiamiBeach: { Component: CarWashNorthMiamiBeach, path: '/car-wash-north-miami-beach-fl' },
}

export function renderNewServicePage(key: string): string {
  const entry = newServicePages[key]
  const { Component } = entry
  return render(entry.path, <Component />)
}
