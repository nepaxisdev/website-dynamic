import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { CtaSection } from '@/frontend/components/CtaSection'
import { MediaImg, StaticImg } from '@/frontend/components/Img'
import { ConsultButton } from '@/frontend/components/ConsultButton'
import { ShareBox } from '@/frontend/components/ShareBox'
import { CaseCard } from '@/frontend/components/cards/CaseCard'
import { DeliverableCard, StepCard } from '@/frontend/components/cards/NumCard'
import { PackageCard } from '@/frontend/components/cards/PackageCard'
import { FaqSection } from '@/frontend/components/sections/FaqSection'
import { SERVICE_FALLBACKS, toDetail } from '@/frontend/content/services'
import { siteUrl } from '@/frontend/lib/format'
import { mediaSources } from '@/frontend/lib/media'
import { socialMeta } from '@/frontend/lib/seo'
import { getCaseStudies, getService, getServices } from '@/frontend/lib/payload'

type Props = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  const services = await getServices()
  const slugs = new Set([...services.map((s) => s.slug), ...SERVICE_FALLBACKS.map((s) => s.slug)])
  return [...slugs].map((slug) => ({ slug }))
}

async function load(slug: string) {
  return toDetail(await getService(slug), slug)
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const s = await load(slug)
  if (!s) return {}
  const doc = await getService(slug)
  const title = doc?.meta?.title || s.title
  const description = doc?.meta?.description || s.heroDescription
  const img = mediaSources(doc?.meta?.image)
  return {
    title,
    description,
    keywords: doc?.meta?.keywords || undefined,
    robots: doc?.meta?.prevent_indexing ? { index: false } : undefined,
    alternates: { canonical: `/services/${slug}` },
    ...socialMeta({ title, description, path: `/services/${slug}`, image: img?.src }),
  }
}

export default async function ServicePage({ params }: Props) {
  const { slug } = await params
  const s = await load(slug)
  if (!s) notFound()
  const cases = s.id ? (await getCaseStudies({ service: s.id, limit: 2 })).docs : []
  const url = `${siteUrl()}/services/${slug}`

  return (
    <>
      <section className="section service-hero" data-theme="light">
        <div className="container service-hero__inner">
          <div className="service-hero__copy">
            <h1 className="h-display" data-reveal="split">
              {s.heroTitle}
            </h1>
            <p className="service-hero__text">{s.heroDescription}</p>
            <ConsultButton service={s.title} className="service-hero__cta">
              Book a free consultation
            </ConsultButton>
          </div>
          <div className="service-hero__media">
            <ShareBox url={url} title={s.title} text={s.heroDescription} heading="Share This Page" className="service-hero__share" />
            {s.image ? (
              <MediaImg media={s.image} priority sizes="(min-width: 1024px) 50vw, 100vw" />
            ) : (
              <StaticImg name={`service-${s.illustration}`} width={1024} height={768} priority sizes="(min-width: 1024px) 50vw, 100vw" />
            )}
          </div>
        </div>
      </section>

      {s.deliverables.length > 0 && (
        <section className="section section--grey" data-theme="light">
          <div className="container">
            <div className="section__head">
              <h2 className="h-section" data-reveal="split">
                What We Deliver
              </h2>
            </div>
            <div className="grid grid--3" data-reveal="stagger">
              {s.deliverables.map((d, i) => (
                <DeliverableCard key={d.title} index={i + 1} title={d.title} description={d.description} keyDeliverable={d.keyDeliverable} />
              ))}
            </div>
          </div>
        </section>
      )}

      {s.steps.length > 0 && (
        <section className="section--dark steps" data-theme="dark">
          <div className="steps__band">
            <div className="container">
              <h2 className="h-section" data-reveal="split">
                {s.stepsHeading}
              </h2>
            </div>
          </div>
          <div className="container">
            <div className="grid grid--4 grid--flush" style={{ paddingTop: 0 }} data-reveal="stagger">
              {s.steps.map((st) => (
                <StepCard key={st.title} {...st} />
              ))}
            </div>
          </div>
        </section>
      )}

      {cases.length > 0 && (
        <section className="section" data-theme="light">
          <div className="container split-head split-head--center">
            <h2 className="h-display" data-reveal="split">
              Case Studies
            </h2>
            <div className="grid grid--2">
              {cases.map((c) => (
                <CaseCard key={c.id} study={c} sizes="(min-width: 1024px) 420px, (min-width: 768px) 50vw, 100vw" />
              ))}
            </div>
          </div>
        </section>
      )}

      {s.packages.length > 0 && (
        <section className="section section--grey" data-theme="light">
          <div className="container">
            <div className="section__head section__head--center">
              <h2 className="h-section" data-reveal="split">
                {s.packagesHeading}
              </h2>
            </div>
            <div className="grid grid--4" data-reveal="stagger">
              {s.packages.map((p) => (
                <PackageCard
                  key={p.title}
                  tall
                  badge={p.badge}
                  title={p.title}
                  description={p.description}
                  includes={p.includes}
                  note={p.billingNote ?? undefined}
                  button={{ label: p.buttonLabel || 'Book a Free call', href: '#contact-form', variant: p.highlighted ? 'black' : 'outline-black' }}
                />
              ))}
            </div>
          </div>
        </section>
      )}

      <FaqSection
        split
        title={
          <>
            Commonly asked questions for <span className="c-accent">{s.heroTitle}</span>
          </>
        }
        items={s.faqs}
      />

      <CtaSection
        heading={s.cta.heading || undefined}
        text={s.cta.text || undefined}
        bullets={s.cta.bullets.length ? s.cta.bullets : undefined}
        variant={s.cta.heading ? 'technical' : 'consultation'}
        defaultService={s.title}
      />
    </>
  )
}
