import type { Metadata } from 'next'
import { Button } from '@/frontend/components/Button'
import { CheckList } from '@/frontend/components/CheckList'
import { LiveClock } from '@/frontend/components/LiveClock'
import { ContactForm } from '@/frontend/components/forms/ContactForm'
import { FaqSection } from '@/frontend/components/sections/FaqSection'
import { HOME_FAQ } from '@/frontend/content/home'
import { serviceOptions, serviceSummaries } from '@/frontend/content/services'
import { getServices } from '@/frontend/lib/payload'
import { getSite } from '@/frontend/lib/site'

export const metadata: Metadata = {
  title: 'Contact Us',
  description: 'Talk to Nepaxis in Dubai or Kathmandu. Send us your project, book a free consultation, or message us on WhatsApp.',
  alternates: { canonical: '/contact' },
}

const TIME_ZONES: Record<string, string> = { dubai: 'Asia/Dubai', nepal: 'Asia/Kathmandu', kathmandu: 'Asia/Kathmandu' }

const PROMISES = ['We reply within one business day', 'Free consultation, no obligation', 'NDA on request before you share details']

export default async function ContactPage() {
  const [site, services] = await Promise.all([getSite(), getServices()])
  const faq = HOME_FAQ.items.filter((_, i) => [1, 5, 6, 7].includes(i))

  return (
    <>
      <section className="section section--grey contact-hero" data-theme="light">
        <div className="container contact-hero__inner">
          <div className="contact-hero__copy">
            <span className="t-label c-accent">Contact</span>
            <h1 className="h-display" data-reveal="split">
              Tell us what you want to build
            </h1>
            <p className="t-body-lg c-grey">
              Share a few details about your project and the right person from our Dubai team will get back to you. Prefer to talk first? Book a call or message us on
              WhatsApp.
            </p>
            <CheckList items={PROMISES} dark />
            <div className="ui-btn-row">
              <Button href={site.whatsappUrl} variant="black" icon="whatsapp" iconPosition="start">
                Message us on WhatsApp
              </Button>
              {site.bookingUrl !== '/contact' && (
                <Button href={site.bookingUrl} variant="outline-black" icon="arrow-right-small">
                  Book a call
                </Button>
              )}
            </div>
            <dl className="contact-hero__quick">
              <div>
                <dt className="t-label">General</dt>
                <dd>
                  <a href={`mailto:${site.generalEmail}`}>{site.generalEmail}</a>
                </dd>
              </div>
              <div>
                <dt className="t-label">Support</dt>
                <dd>
                  <a href={`mailto:${site.supportEmail}`}>{site.supportEmail}</a>
                </dd>
              </div>
              <div>
                <dt className="t-label">Careers</dt>
                <dd>
                  <a href={`mailto:${site.careerEmail}`}>{site.careerEmail}</a>
                </dd>
              </div>
            </dl>
          </div>
          <div className="contact-hero__form" data-reveal="fade">
            <ContactForm variant="full" services={serviceOptions(serviceSummaries(services))} submitLabel="Send message" />
          </div>
        </div>
      </section>

      <section className="section" data-theme="light">
        <div className="container">
          <div className="section__head section__head--split">
            <h2 className="h-section" data-reveal="split">
              Our offices
            </h2>
            <p className="t-body c-grey contact-offices__note">Project management in Dubai. Engineering in Kathmandu.</p>
          </div>
          <div className="office-grid office-grid--wide" data-reveal="stagger">
            {site.offices.map((o, i) => {
              const tz = TIME_ZONES[o.name.toLowerCase()]
              return (
                <article key={o.name} className={`office-card${i === 0 ? ' office-card--dark' : ''}`}>
                  <div className="office-card__head">
                    <h3 className="t-title">{o.name}</h3>
                    {tz && <LiveClock timeZone={tz} label={o.name} />}
                  </div>
                  {o.address && <address>{o.address.split('\n').map((line) => [line, <br key={line} />])}</address>}
                  <div className="office-card__links">
                    {o.email && <a href={`mailto:${o.email}`}>{o.email}</a>}
                    {o.phone && <a href={`tel:${o.phone.replace(/\s/g, '')}`}>{o.phone}</a>}
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      <FaqSection title="Before you get in touch" items={faq} className="section--flush-top" />
    </>
  )
}
