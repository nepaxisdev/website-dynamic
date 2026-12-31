import type { Metadata } from 'next'
import { Button } from '@/frontend/components/Button'
import { CtaSection } from '@/frontend/components/CtaSection'
import { FactGrid } from '@/frontend/components/FactGrid'
import { ProblemCard } from '@/frontend/components/cards/ProblemCard'
import { FaqSection } from '@/frontend/components/sections/FaqSection'
import { ProcessSection } from '@/frontend/components/sections/ProcessSection'
import { ServicesGrid } from '@/frontend/components/sections/ServicesGrid'
import { resolveHref, serviceSummaries } from '@/frontend/content/services'
import { IN_BRIEF, SERVICES_CTA_TEXT, SERVICES_FAQ, SERVICES_HERO, SERVICES_PROCESS, SERVICE_FINDER } from '@/frontend/content/services-page'
import { getServices } from '@/frontend/lib/payload'
import { getSite } from '@/frontend/lib/site'

export const metadata: Metadata = {
  title: SERVICES_HERO.title,
  description: 'Web, mobile and custom software, AI and WhatsApp automation, cloud and digital marketing from one Dubai company with its own engineering team in Nepal.',
  alternates: { canonical: '/services' },
}

export default async function ServicesPage() {
  const [site, services] = await Promise.all([getSite(), getServices()])
  const summaries = serviceSummaries(services)
  return (
    <>
      <section className="section section--grey page-hero" data-theme="light">
        <div className="container page-hero__inner">
          <h1 className="h-display page-hero__title" data-reveal="split">
            {SERVICES_HERO.title}
          </h1>
          <div className="page-hero__text">
            <p>{SERVICES_HERO.text}</p>
            <p className="t-medium">{SERVICES_HERO.audience}</p>
          </div>
          <div className="ui-btn-row">
            <Button href={site.bookingUrl} variant="black">
              Book a free 15-minute call
            </Button>
            <Button href={site.whatsappUrl} variant="primary" icon="whatsapp">
              Chat on WhatsApp
            </Button>
            {site.brochures.brief && (
              <Button href={site.brochures.brief} variant="white" icon="file-download" download>
                Download brochure brief
              </Button>
            )}
            {site.brochures.extensive && (
              <Button href={site.brochures.extensive} variant="white" icon="file-download" download>
                Download extensive brochure
              </Button>
            )}
          </div>
        </div>
      </section>
      <section className="section" data-theme="light" style={{ paddingTop: 64 }} aria-label="What we do">
        <div className="container">
          <ServicesGrid services={summaries} headingLevel="h2" />
        </div>
      </section>

      <section className="section section--soft section--line-top pain" data-theme="light">
        <div className="container">
          <h2 className="h-section pain__title" data-reveal="split">
            {SERVICE_FINDER.title} <span className="c-accent">{SERVICE_FINDER.accent}</span>
          </h2>
          <div className="grid grid--4" data-reveal="stagger">
            {SERVICE_FINDER.items.map((p) => (
              <ProblemCard key={p.problem} title={p.problem} link={{ label: p.label, href: resolveHref(p.href, summaries, site.bookingUrl) }} />
            ))}
          </div>
        </div>
      </section>

      <ProcessSection title={SERVICES_PROCESS.title} steps={SERVICES_PROCESS.steps} />

      <section className="section" data-theme="light">
        <div className="container">
          <div className="section__head brief__head">
            <h2 className="h-section" data-reveal="split">
              {IN_BRIEF.title}
            </h2>
            <p>{IN_BRIEF.text}</p>
          </div>
          <FactGrid facts={IN_BRIEF.facts} light />
        </div>
      </section>

      <FaqSection title={SERVICES_FAQ.title} items={SERVICES_FAQ.items} className="section--flush-top" />
      <CtaSection text={SERVICES_CTA_TEXT} />
    </>
  )
}
