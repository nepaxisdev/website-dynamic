import Link from 'next/link'
import type { Site, SocialKey } from '../lib/site'
import { Icon, type IconName } from './Icon'
import { NewsletterForm } from './forms/NewsletterForm'

// WhatsApp Automation only shows once its page exists in the CMS (`services`)
const SERVICE_LINKS = [
  { label: 'AI & Automation', slug: 'ai-automation' },
  { label: 'WhatsApp Automation', slug: 'whatsapp-automation' },
  { label: 'Web Development', slug: 'web-development' },
  { label: 'Mobile App Development', slug: 'mobile-app-development' },
  { label: 'Custom Software Development', slug: 'custom-software' },
  { label: 'Cloud and DevOps', slug: 'cloud-devops' },
  { label: 'Digital Marketing', slug: 'digital-marketing' },
]

const WE_SERVE = ['Dubai', 'Abu Dhabi', 'Sharjah', 'Across the GCC']

const QUICK_LINKS = [
  { label: 'About Us', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
]

const SOCIAL_ORDER: SocialKey[] = ['linkedin', 'x', 'facebook', 'whatsapp', 'instagram', 'youtube']

export function Footer({ site, serviceSlugs }: { site: Site; serviceSlugs: string[] }) {
  return (
    <footer className="site-footer" data-theme="light">
      <div className="container site-footer__inner">
        <div className="site-footer__top">
          <div className="stack" style={{ gap: 48 }}>
            <div className="site-footer__contact">
              <h2 className="site-footer__heading">Business</h2>
              <a href={`mailto:${site.generalEmail}`}>{site.generalEmail}</a>
            </div>
            <div className="site-footer__offices">
              {site.offices.map((o) => (
                <div key={o.name} className="site-footer__contact">
                  <h2 className="site-footer__heading">{o.name}</h2>
                  {o.email && <a href={`mailto:${o.email}`}>{o.email}</a>}
                  {o.phone && <a href={`tel:${o.phone.replace(/\s/g, '')}`}>{o.phone}</a>}
                  {o.address && (
                    <address>
                      {o.address.split('\n').map((line) => (
                        <span key={line} style={{ display: 'block' }}>
                          {line}
                        </span>
                      ))}
                    </address>
                  )}
                </div>
              ))}
            </div>
          </div>
          <div className="site-footer__side">
            <div className="site-footer__contact">
              <h2 className="site-footer__heading">Careers</h2>
              <span>Join Us</span>
              <a href={`mailto:${site.careerEmail}`}>{site.careerEmail}</a>
            </div>
            <div className="site-footer__contact">
              <h2 className="site-footer__heading">Help &amp; Support</h2>
              <span>Do you have a request query?</span>
              <a href={`mailto:${site.supportEmail}`}>{site.supportEmail}</a>
            </div>
          </div>
        </div>

        <div className="site-footer__bottom">
          <div className="site-footer__brand">
            <Link href="/" aria-label="Nepaxis home" className="logo-full">
              <Icon name="logo-full" />
            </Link>
            <p className="site-footer__tagline">Start your digital transformation with us!</p>
            <div className="site-footer__socials">
              {SOCIAL_ORDER.filter((k) => site.socials[k]).map((k) => (
                <a key={k} href={site.socials[k]} target="_blank" rel="noopener noreferrer" aria-label={`Nepaxis on ${k}`}>
                  <Icon name={`social-${k}` as IconName} />
                </a>
              ))}
            </div>
          </div>
          <div className="site-footer__links">
            <nav className="site-footer__row" aria-label="Services">
              <h2 className="site-footer__label t-label">Services</h2>
              <ul className="site-footer__list">
                {SERVICE_LINKS.filter((l) => serviceSlugs.includes(l.slug)).map((l) => (
                  <li key={l.slug}>
                    <Link href={`/services/${l.slug}`}>{l.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
            <nav className="site-footer__row" aria-label="Quick links">
              <h2 className="site-footer__label t-label">Quick Links</h2>
              <ul className="site-footer__list">
                {QUICK_LINKS.map((l) => (
                  <li key={l.label}>
                    <Link href={l.href}>{l.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="site-footer__row">
              <h2 className="site-footer__label t-label">We serve</h2>
              <ul className="site-footer__list">
                {WE_SERVE.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </div>
            <div className="site-footer__row">
              <h2 className="site-footer__label t-label">Newsletter</h2>
              <NewsletterForm />
            </div>
          </div>
        </div>
        <p className="site-footer__copy">
          © Nepaxis Technologies, LLC | {new Date().getFullYear()} · TRN: 105201238000001 · <Link href="/privacy-policy">Privacy Policy</Link> · <Link href="/terms-of-service">Terms of Service</Link>
        </p>
      </div>
    </footer>
  )
}
