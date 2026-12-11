import { draftMode } from 'next/headers'
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import type { Service } from '@/payload-types'
import { CtaSection } from '@/frontend/components/CtaSection'
import { Icon } from '@/frontend/components/Icon'
import { MediaImg } from '@/frontend/components/Img'
import { RichText } from '@/frontend/components/RichText'
import { ShareBox } from '@/frontend/components/ShareBox'
import { StickyRail } from '@/frontend/components/StickyRail'
import { Tag } from '@/frontend/components/Tag'
import { CaseCard } from '@/frontend/components/cards/CaseCard'
import { asDoc, mediaSources } from '@/frontend/lib/media'
import { siteUrl } from '@/frontend/lib/format'
import { socialMeta } from '@/frontend/lib/seo'
import { getCaseStudies, getCaseStudy, getNextCaseStudy } from '@/frontend/lib/payload'

type Props = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  const { docs } = await getCaseStudies({ limit: 50 })
  return docs.map((c) => ({ slug: c.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const c = await getCaseStudy(slug)
  if (!c) return {}
  const img = mediaSources(c.meta?.image ?? c.cover_image)
  const title = c.meta?.title || c.title
  const description = c.meta?.description || c.subtitle
  return {
    title,
    description,
    keywords: c.meta?.keywords || undefined,
    robots: c.meta?.prevent_indexing ? { index: false } : undefined,
    alternates: { canonical: `/case-studies/${slug}` },
    ...socialMeta({ title, description, path: `/case-studies/${slug}`, image: img?.src, type: 'article' }),
  }
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params
  const { isEnabled: preview } = await draftMode()
  const study = await getCaseStudy(slug, preview)
  if (!study) notFound()

  const service = asDoc<Service>(study.service)
  const o = study.overview
  const url = `${siteUrl()}/case-studies/${study.slug}`
  const share = { url, title: study.title, text: study.subtitle, image: mediaSources(study.cover_image)?.src }
  const next = await getNextCaseStudy(study)

  return (
    <article>
      <section className="section case-hero" data-theme="light">
        <div className="container">
          <div className="case-hero__badge">
            <Tag variant="green">Case Study #{study.caseNumber}</Tag>
          </div>
          <div className="article-hero__inner">
            <div className="article-hero__copy">
              {(service || study.engagement) && (
                <p className="case-hero__crumb">
                  {service && <Link href={`/services/${service.slug}`}>{service.heroTitle || service.title}</Link>}
                  {service && study.engagement && <span className="case-hero__dot" aria-hidden />}
                  {study.engagement && <span>{study.engagement}</span>}
                </p>
              )}
              <h1 className="t-title-xl" data-reveal="split">
                {study.title}
              </h1>
              <p className="article-hero__sub">{study.subtitle}</p>
              <ShareBox {...share} heading="Share this Case Study" />
            </div>
            <div className="article-hero__media">
              <MediaImg media={study.cover_image} priority sizes="(min-width: 1024px) 654px, 100vw" />
            </div>
          </div>
        </div>
      </section>

      {o && (o.heading || o.industry || o.metrics?.length) && (
        <section className="section overview" data-theme="light">
          <div className="container">
            {o.heading && <h2 className="t-title overview__heading">{o.heading}</h2>}
            <div className="overview__grid">
              <div className="overview__main">
                <div className="overview__pair overview__facts">
                  {o.industry && (
                    <div className="overview__fact">
                      <span className="overview__label">Industry</span>
                      <span className="overview__value">{o.industry}</span>
                    </div>
                  )}
                  {o.companySize && (
                    <div className="overview__fact">
                      <span className="overview__label">Company Size</span>
                      <span className="overview__value">{o.companySize}</span>
                    </div>
                  )}
                </div>
                <div className="overview__pair">
                  {o.challenge && (
                    <div>
                      <p className="overview__box-head">The Challenge</p>
                      <p className="overview__box-body">{o.challenge}</p>
                    </div>
                  )}
                  {o.solution && (
                    <div>
                      <p className="overview__box-head">The Solution</p>
                      <p className="overview__box-body">{o.solution}</p>
                    </div>
                  )}
                </div>
                {o.coreSystems && (
                  <div className="overview__fact">
                    <span className="overview__label overview__label--plain">Core Systems</span>
                    <span className="overview__value">{o.coreSystems}</span>
                  </div>
                )}
              </div>
              {o.metrics && o.metrics.length > 0 && (
                <dl className="overview__metrics" data-reveal="stagger">
                  {o.metrics.map((m) => (
                    <div key={m.id ?? m.label} className="overview__metric">
                      <dt className="overview__metric-value">
                        {m.value} {m.note && <small>{m.note}</small>}
                      </dt>
                      <dd className="overview__metric-label">{m.label}</dd>
                    </div>
                  ))}
                </dl>
              )}
            </div>
          </div>
        </section>
      )}

      <section className="section case-body" data-theme="light">
        <div className="container case-body__grid">
          <div className="case-body__rail">
            <StickyRail>
              <ShareBox {...share} vertical />
            </StickyRail>
          </div>
          <RichText data={study.text} />
          <div />
        </div>
      </section>

      {next && (
        <section className="section section--grey next-case" data-theme="light">
          <div className="container next-case__inner">
            <div className="next-case__left">
              <h2 className="h-display">Next Case Study</h2>
              <Link href="/case-studies" className="back-link">
                <Icon name="back" />
                Back to Case Studies
              </Link>
            </div>
            <CaseCard study={next} sizes="(min-width: 1024px) 744px, 100vw" />
          </div>
        </section>
      )}
      <CtaSection />
    </article>
  )
}
