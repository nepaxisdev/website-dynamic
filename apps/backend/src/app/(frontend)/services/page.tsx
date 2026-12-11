import type { Metadata } from 'next'
import { Button } from '@/frontend/components/Button'
import { CtaSection } from '@/frontend/components/CtaSection'
import { ServicesGrid } from '@/frontend/components/sections/ServicesGrid'
import { serviceSummaries } from '@/frontend/content/services'
import { getServices } from '@/frontend/lib/payload'
import { getSite } from '@/frontend/lib/site'

export const metadata: Metadata = {
  title: 'Our Services',
  description: 'AI and automation, web, mobile, custom software, cloud and digital marketing, delivered from Dubai with engineering in Nepal.',
  alternates: { canonical: '/services' },
}

export default async function ServicesPage() {
  const [site, services] = await Promise.all([getSite(), getServices()])
  return (
    <>
      <section className="section section--grey page-hero" data-theme="light">
        <div className="container page-hero__inner">
          <h1 className="h-display" data-reveal="split">
            Our Services
          </h1>
          <div className="ui-btn-row">
            {site.brochures.brief && (
              <Button href={site.brochures.brief} variant="black" icon="file-download" download>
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
      <section className="section" data-theme="light" style={{ paddingTop: 64 }}>
        <div className="container">
          <ServicesGrid services={serviceSummaries(services)} headingLevel="h2" />
        </div>
      </section>
      <CtaSection />
    </>
  )
}
