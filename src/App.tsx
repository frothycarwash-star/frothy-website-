import { lazy, Suspense } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { SpeedInsights } from '@vercel/speed-insights/react'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import WhatsAppButton from './components/WhatsAppButton'
import Home from './pages/Home'

const Services = lazy(() => import('./pages/Services'))
const Ceramic = lazy(() => import('./pages/Ceramic'))
const Memberships = lazy(() => import('./pages/Memberships'))
const About = lazy(() => import('./pages/About'))
const Contact = lazy(() => import('./pages/Contact'))
const Gallery = lazy(() => import('./pages/Gallery'))
const NotFound = lazy(() => import('./pages/NotFound'))
const PrivacyPolicy = lazy(() => import('./pages/PrivacyPolicy'))
const HandCarWashHollywood = lazy(() => import('./pages/HandCarWashHollywood'))
const CarDetailingHollywood = lazy(() => import('./pages/CarDetailingHollywood'))
const CeramicCoatingHollywood = lazy(() => import('./pages/CeramicCoatingHollywood'))
const CeramicCoatingCost = lazy(() => import('./pages/CeramicCoatingCost'))
const HandWashVsTunnel = lazy(() => import('./pages/HandWashVsTunnel'))
const CarWashHallandaleBeach = lazy(() => import('./pages/CarWashHallandaleBeach'))
const CarWashDaniaBeach = lazy(() => import('./pages/CarWashDaniaBeach'))
const CarWashPembrokePines = lazy(() => import('./pages/CarWashPembrokePines'))
const CarWashAventura = lazy(() => import('./pages/CarWashAventura'))
const AreasWeServe = lazy(() => import('./pages/AreasWeServe'))
const PaintCorrection = lazy(() => import('./pages/PaintCorrection'))
const PetHairRemoval = lazy(() => import('./pages/PetHairRemoval'))
const SmokeOdorRemoval = lazy(() => import('./pages/SmokeOdorRemoval'))
const EngineBayCleaning = lazy(() => import('./pages/EngineBayCleaning'))
const HeadlightRestoration = lazy(() => import('./pages/HeadlightRestoration'))
const CarWashFortLauderdale = lazy(() => import('./pages/CarWashFortLauderdale'))
const CarWashDavie = lazy(() => import('./pages/CarWashDavie'))
const CarWashCooperCity = lazy(() => import('./pages/CarWashCooperCity'))
const CarWashSunnyIsles = lazy(() => import('./pages/CarWashSunnyIsles'))
const CarWashNorthMiamiBeach = lazy(() => import('./pages/CarWashNorthMiamiBeach'))

export default function App() {
  const location = useLocation()
  return (
    <div className="min-h-screen bg-frothy-foam">
      <Navbar />
      <main>
        <Suspense fallback={<div className="min-h-screen" />}>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/services" element={<Services />} />
            <Route path="/ceramic" element={<Ceramic />} />
            <Route path="/memberships" element={<Memberships />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/areas-we-serve" element={<AreasWeServe />} />
            <Route path="/privacy-policy" element={<PrivacyPolicy />} />
            <Route path="/hand-car-wash-hollywood-fl" element={<HandCarWashHollywood />} />
            <Route path="/car-detailing-hollywood-fl" element={<CarDetailingHollywood />} />
            <Route path="/ceramic-coating-hollywood-fl" element={<CeramicCoatingHollywood />} />
            <Route path="/ceramic-coating-cost-hollywood-fl" element={<CeramicCoatingCost />} />
            <Route path="/hand-wash-vs-tunnel-wash" element={<HandWashVsTunnel />} />
            <Route path="/car-wash-hallandale-beach-fl" element={<CarWashHallandaleBeach />} />
            <Route path="/car-wash-dania-beach-fl" element={<CarWashDaniaBeach />} />
            <Route path="/car-wash-pembroke-pines-fl" element={<CarWashPembrokePines />} />
            <Route path="/car-wash-aventura-fl" element={<CarWashAventura />} />
            <Route path="/paint-correction-hollywood-fl" element={<PaintCorrection />} />
            <Route path="/pet-hair-removal-hollywood-fl" element={<PetHairRemoval />} />
            <Route path="/smoke-odor-removal-hollywood-fl" element={<SmokeOdorRemoval />} />
            <Route path="/engine-bay-cleaning-hollywood-fl" element={<EngineBayCleaning />} />
            <Route path="/headlight-restoration-hollywood-fl" element={<HeadlightRestoration />} />
            <Route path="/car-wash-fort-lauderdale-fl" element={<CarWashFortLauderdale />} />
            <Route path="/car-wash-davie-fl" element={<CarWashDavie />} />
            <Route path="/car-wash-cooper-city-fl" element={<CarWashCooperCity />} />
            <Route path="/car-wash-sunny-isles-fl" element={<CarWashSunnyIsles />} />
            <Route path="/car-wash-north-miami-beach-fl" element={<CarWashNorthMiamiBeach />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      <Footer />
      <WhatsAppButton />
      <SpeedInsights route={location.pathname} />
    </div>
  )
}
