import { Link } from 'react-router-dom'
import type { ComponentType, SVGProps } from 'react'
import { Phone, Mail, MapPin, Clock } from 'lucide-react'
import { GIFT_CARD_URL } from './Navbar'

const serviceLinks = [
  { label: 'Hand Wash', to: '/services' },
  { label: 'Full Detail', to: '/services' },
  { label: 'Ceramic Coating', to: '/ceramic' },
  { label: 'Memberships', to: '/memberships' },
  { label: 'Book Now', to: '/contact', external: false },
]

const seoLinks = [
  { label: 'Hand Car Wash Hollywood, FL', to: '/hand-car-wash-hollywood-fl' },
  { label: 'Car Detailing Hollywood, FL', to: '/car-detailing-hollywood-fl' },
  { label: 'Ceramic Coating Hollywood, FL', to: '/ceramic-coating-hollywood-fl' },
  { label: 'Ceramic Coating Cost', to: '/ceramic-coating-cost-hollywood-fl' },
  { label: 'Hand Wash vs. Tunnel Wash', to: '/hand-wash-vs-tunnel-wash' },
]

const areaLinks = [
  { label: 'Hollywood, FL', to: '/' },
  { label: 'Hallandale Beach, FL', to: '/car-wash-hallandale-beach-fl' },
  { label: 'Aventura, FL', to: '/car-wash-aventura-fl' },
  { label: 'Dania Beach, FL', to: '/car-wash-dania-beach-fl' },
  { label: 'Pembroke Pines, FL', to: '/car-wash-pembroke-pines-fl' },
]

type IconProps = SVGProps<SVGSVGElement>

const InstagramIcon = (props: IconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
    <path d="M12 2.16c3.2 0 3.58.01 4.85.07 3.25.15 4.77 1.69 4.92 4.92.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.15 3.23-1.66 4.77-4.92 4.92-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-3.26-.15-4.77-1.7-4.92-4.92C2.17 15.58 2.16 15.2 2.16 12s.01-3.58.07-4.85C2.38 3.92 3.9 2.38 7.15 2.23 8.42 2.17 8.8 2.16 12 2.16zM12 0C8.74 0 8.33.01 7.05.07 2.7.27.27 2.69.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.2 4.36 2.62 6.78 6.98 6.98C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c4.35-.2 6.78-2.62 6.98-6.98.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.2-4.35-2.62-6.78-6.98-6.98C15.67.01 15.26 0 12 0zm0 5.84a6.16 6.16 0 100 12.32 6.16 6.16 0 000-12.32zM12 16a4 4 0 110-8 4 4 0 010 8zm6.41-11.85a1.44 1.44 0 100 2.88 1.44 1.44 0 000-2.88z" />
  </svg>
)

const TikTokIcon = (props: IconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
    <path d="M12.53.02C13.84 0 15.14.01 16.44 0c.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
  </svg>
)

const FacebookIcon = (props: IconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
    <path d="M24 12.07C24 5.41 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.04V9.41c0-3.02 1.8-4.7 4.54-4.7 1.31 0 2.68.24 2.68.24v2.97h-1.5c-1.5 0-1.96.93-1.96 1.89v2.26h3.32l-.53 3.5h-2.8V24C19.62 23.1 24 18.1 24 12.07z" />
  </svg>
)

const YouTubeIcon = (props: IconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
    <path d="M23.5 6.19a3.02 3.02 0 00-2.12-2.14C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.38.5A3.02 3.02 0 00.5 6.19C0 8.07 0 12 0 12s0 3.93.5 5.81a3.02 3.02 0 002.12 2.14c1.88.5 9.38.5 9.38.5s7.5 0 9.38-.5a3.02 3.02 0 002.12-2.14C24 15.93 24 12 24 12s0-3.93-.5-5.81zM9.55 15.57V8.43L15.82 12l-6.27 3.57z" />
  </svg>
)

const LinkedInIcon = (props: IconProps) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
    <path d="M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 110-4.13 2.06 2.06 0 010 4.13zM7.12 20.45H3.56V9h3.56v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z" />
  </svg>
)

const socialLinks: { name: string; url: string; icon: ComponentType<IconProps>; label: string }[] = [
  {
    name: 'Instagram',
    url: 'https://www.instagram.com/frothycarwashlounge/',
    icon: InstagramIcon,
    label: 'Instagram: @frothycarwashlounge',
  },
  {
    name: 'TikTok',
    url: 'https://www.tiktok.com/@frothycarwashlounge',
    icon: TikTokIcon,
    label: 'TikTok: @frothycarwashlounge',
  },
  {
    name: 'Facebook',
    url: 'https://www.facebook.com/frothycarlounge',
    icon: FacebookIcon,
    label: 'Facebook: Frothy Carwash Lounge',
  },
  {
    name: 'YouTube',
    url: 'https://www.youtube.com/@Frothycarwash',
    icon: YouTubeIcon,
    label: 'YouTube: @Frothycarwash',
  },
  {
    name: 'LinkedIn',
    url: 'https://www.linkedin.com/company/frothycarlounge/',
    icon: LinkedInIcon,
    label: 'LinkedIn: Frothy Carwash Lounge',
  },
]

export default function Footer() {
  return (
    <footer className="bg-frothy-navy text-frothy-foam">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-5">
            <Link to="/" className="inline-block mb-4">
              <span className="text-frothy-yellow font-body font-bold text-2xl tracking-wide">
                FROTHY
              </span>
              <span className="block text-frothy-yellow/50 text-xs tracking-[0.2em] uppercase mt-1">
                Carwash Lounge
              </span>
            </Link>
            <p className="text-frothy-foam/60 text-sm italic mb-6 max-w-xs">
              Full Steam Ahead™
            </p>
            <p className="text-frothy-foam/60 text-sm leading-relaxed mb-6 max-w-sm">
              Where clean cars meet good company. Hollywood&apos;s premium hand car wash and lounge experience.
            </p>
            <div className="space-y-3 mb-8">
              <a
                href="tel:9545103073"
                className="flex items-center gap-2 text-frothy-blue font-semibold text-base hover:text-frothy-yellow transition-colors"
              >
                <Phone className="w-4 h-4" />
                (954) 510-3073
              </a>
              <a
                href="https://maps.google.com/?q=2223+Pembroke+Rd+Hollywood+FL+33020"
                data-analytics-event="get_directions"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-frothy-foam/60 text-sm hover:text-frothy-yellow transition-colors"
              >
                <MapPin className="w-4 h-4" />
                2223 Pembroke Rd, Hollywood FL 33020
              </a>
              <a
                href="mailto:info@frothycarwash.com"
                className="flex items-center gap-2 text-frothy-foam/60 text-sm hover:text-frothy-yellow transition-colors"
              >
                <Mail className="w-4 h-4" />
                info@frothycarwash.com
              </a>
            </div>

            {/* Social Media Links */}
            <h4 className="text-frothy-yellow text-xs font-bold tracking-[0.15em] uppercase mb-4">
              Follow Us
            </h4>
            <div className="flex flex-wrap gap-3">
              {socialLinks.map((social) => {
                const Icon = social.icon
                return (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={social.label}
                    aria-label={social.label}
                    className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-white/[0.08] hover:bg-frothy-blue hover:text-frothy-navy transition-all"
                  >
                    <Icon className="w-5 h-5" />
                  </a>
                )
              })}
            </div>
          </div>

          {/* Services Column */}
          <div className="lg:col-span-3">
            <h4 className="text-frothy-yellow text-xs font-bold tracking-[0.15em] uppercase mb-5">
              Services
            </h4>
            <ul className="space-y-3 mb-8">
              {serviceLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-frothy-foam/60 text-sm hover:text-frothy-yellow transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li>
                <a
                  href={GIFT_CARD_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-frothy-foam/60 text-sm hover:text-frothy-yellow transition-colors"
                >
                  Buy a Gift Card
                </a>
              </li>
            </ul>
            <h4 className="text-frothy-yellow text-xs font-bold tracking-[0.15em] uppercase mb-5">
              Nearby Areas
            </h4>
            <ul className="space-y-3 mb-8">
              {areaLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-frothy-foam/60 text-sm hover:text-frothy-yellow transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <h4 className="text-frothy-yellow text-xs font-bold tracking-[0.15em] uppercase mb-5">
              Popular Searches
            </h4>
            <ul className="space-y-3">
              {seoLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    to={link.to}
                    className="text-frothy-foam/60 text-sm hover:text-frothy-yellow transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Hours Column */}
          <div className="lg:col-span-4">
            <h4 className="text-frothy-yellow text-xs font-bold tracking-[0.15em] uppercase mb-5">
              Hours
            </h4>
            <ul className="space-y-2.5 mb-6">
              {['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'].map(
                (day) => (
                  <li key={day} className="flex items-center justify-between text-sm">
                    <span className="text-frothy-foam/60">{day}</span>
                    <span className="text-frothy-foam/80 font-medium flex items-center gap-2">
                      <Clock className="w-3.5 h-3.5 text-frothy-blue" />
                      8AM – 7PM
                    </span>
                  </li>
                )
              )}
            </ul>
            <div className="bg-white/[0.04] rounded-lg px-4 py-3 border border-white/[0.06]">
              <p className="text-frothy-yellow text-sm font-semibold">
                Open 7 days · Walk-ins welcome
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-3">
          <p className="text-frothy-foam/60 text-xs">
            &copy; {new Date().getFullYear()} Frothy Carwash Lounge · Hollywood, FL
          </p>
          <div className="flex items-center gap-4">
            <Link
              to="/privacy-policy"
              className="text-frothy-foam/60 text-xs hover:text-frothy-yellow transition-colors"
            >
              Privacy Policy
            </Link>
            <span className="text-frothy-foam/20 text-xs">|</span>
            <a
              href="/llms.txt"
              className="text-frothy-foam/60 text-xs hover:text-frothy-yellow transition-colors"
            >
              AI Summary
            </a>
            <span className="text-frothy-foam/20 text-xs">|</span>
            <p className="text-frothy-foam/60 text-xs">
              Hand Wash · Coffee · Lounge
            </p>
          </div>
        </div>
      </div>
    </footer>
  )
}
