import { Button } from '@/frontend/components/Button'
import { CtaSection } from '@/frontend/components/CtaSection'
import { CompareTable } from '@/frontend/components/CompareTable'
import { StaticImg } from '@/frontend/components/Img'
import { LiveClock } from '@/frontend/components/LiveClock'
import { PackageCard } from '@/frontend/components/cards/PackageCard'
import { ProblemCard } from '@/frontend/components/cards/ProblemCard'
import { FaqSection } from '@/frontend/components/sections/FaqSection'
import { ProcessSection } from '@/frontend/components/sections/ProcessSection'
import { ServicesGrid } from '@/frontend/components/sections/ServicesGrid'
import { COMPARISON, HERO, HOME_CTA, HOME_FAQ, HOME_SERVICES, OFFICES, PAIN_POINTS, PROCESS, SECTORS, STARTING_POINTS, VALUE_PROPS } from '@/frontend/content/home'
import { resolveHref, serviceSummaries } from '@/frontend/content/services'
import { getServices } from '@/frontend/lib/payload'
import { getSite } from '@/frontend/lib/site'

const LOGOS = [
  { src: 'client-1', w: 116, h: 20 },
  { src: 'client-2', w: 116, h: 33 },
  { src: 'client-3', w: 116, h: 23 },
  { src: 'client-4', w: 37, h: 41 },
  { src: 'client-5', w: 116, h: 23 },
]

export default async function HomePage() {
  const [site, services] = await Promise.all([getSite(), getServices()])
  const summaries = serviceSummaries(services)

  return (
    <>
      {/* Hero */}
      <section className="section section--dark hero" data-theme="dark">
        <div className="container">
          <div className="hero__intro">
            <div>
              <h1 className="h-display" data-reveal="split">
                {HERO.title}
              </h1>
              <p className="hero__sub">{HERO.sub}</p>
            </div>
            <div className="ui-btn-row">
              <Button href={site.bookingUrl} variant="white">
                Book a free 15-min call
              </Button>
              <Button href={site.whatsappUrl} variant="primary" icon="whatsapp">
                Chat on WhatsApp
              </Button>
            </div>
            <p className="hero__note t-small">{HERO.note}</p>
          </div>
          <div className="hero__offices">
            <h2 className="h-section" data-reveal="split">
              {OFFICES.title}
            </h2>
            <p>{OFFICES.sub}</p>
          </div>
          <div className="hero__cards" data-reveal="stagger">
            {OFFICES.locations.map((loc, i) => (
              <article key={loc.key} className="loc-card">
                <div className="loc-card__top">
                  <div className="loc-card__bg">
                    <StaticImg name={loc.image} width={1600} height={1600} sizes="(min-width: 1024px) 50vw, 100vw" priority={i === 0} />
                  </div>
                  <div>
                    <p className="loc-card__label">{loc.label}</p>
                    <h3 className="loc-card__city">{loc.city}</h3>
                  </div>
                  <LiveClock timeZone={loc.timeZone} label={loc.city} />
                </div>
                <ul className="loc-card__cells">
                  {loc.cells.map((c) => (
                    <li key={c}>{c}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Trusted by */}
      <section className="trusted" data-theme="dark" aria-label="Trusted by">
        <div className="container trusted__frame">
          <p className="trusted__label t-label">Trusted by businesses across the UAE</p>
          <div className="trusted__viewport">
            {/* Logos twice so the strip loops seamlessly; the copy is hidden from screen readers */}
            <div className="trusted__track">
              {[...LOGOS, ...LOGOS].map((l, i) => (
                <div key={`${l.src}-${i}`} className="trusted__cell" aria-hidden={i >= LOGOS.length || undefined}>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={`/images/v2/logos/${l.src}.svg`} width={l.w} height={l.h} alt={i >= LOGOS.length ? '' : 'Client logo'} loading="lazy" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Pain points */}
      <section className="section section--soft section--line-bottom pain" data-theme="light">
        <div className="container">
          <div className="pain__title">
            <h2 className="h-section" data-reveal="split">
              {PAIN_POINTS.title} <span className="c-accent">{PAIN_POINTS.accent}</span>
            </h2>
            <p>{PAIN_POINTS.sub}</p>
          </div>
          <div className="grid grid--4" data-reveal="stagger">
            {PAIN_POINTS.items.map((p) => (
              <ProblemCard key={p.title} title={p.title} description={p.desc} fix={p.fix} link={{ ...p.link, href: resolveHref(p.link.href, summaries) }} />
            ))}
          </div>
          <div className="section__footer">
            <Button href={site.bookingUrl} variant="black">
              Book a free 15-min call
            </Button>
          </div>
        </div>
      </section>

      {/* Comparison */}
      <section className="section section--line-bottom compare" data-theme="light">
        <div className="container">
          <div className="compare__head">
            <div className="stack" style={{ gap: 16 }}>
              <h2 className="h-section" data-reveal="split">
                {COMPARISON.title}
              </h2>
              <p>{COMPARISON.sub}</p>
            </div>
            <Button href="/about" variant="secondary" icon="circle-arrow-right">
              Learn More About Us
            </Button>
          </div>
          <CompareTable columns={COMPARISON.columns} rows={COMPARISON.rows} />
        </div>
      </section>

      {/* Value props + approach */}
      <section id="approach" className="section section--grey values" data-theme="light">
        <div className="container">
          <div className="values__grid" data-reveal="stagger">
            {VALUE_PROPS.map((v) => (
              <article key={v.title} className="values__item">
                <div className="values__text">
                  <h3 className="t-title">{v.title}</h3>
                  <p className="t-small">{v.desc}</p>
                </div>
                <div className="values__img">
                  <StaticImg name={v.image} width={1200} height={896} sizes="(min-width: 768px) 33vw, 100vw" />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      <ProcessSection id="process" title={PROCESS.title} sub={PROCESS.sub} steps={PROCESS.steps} />

      {/* Services */}
      <section id="services" className="section" data-theme="light">
        <div className="container">
          <div className="section__head section__head--split">
            <h2 className="h-section" data-reveal="split">
              {HOME_SERVICES.title}
            </h2>
            <div className="services-intro">
              <p className="t-small c-grey">{HOME_SERVICES.label}</p>
              <p>{HOME_SERVICES.sub}</p>
            </div>
          </div>
          <ServicesGrid services={summaries} />
          <div className="section__footer">
            <Button href="/services" variant="secondary" icon="circle-arrow-right">
              View all our services
            </Button>
          </div>
        </div>
      </section>

      {/* Starting points */}
      <section id="starting-points" className="section section--grey section--line-top starts" data-theme="light">
        <div className="container">
          <div className="section__head section__head--center">
            <h2 className="h-section" data-reveal="split">
              {STARTING_POINTS.title}
            </h2>
          </div>
          <div className="grid grid--4" data-reveal="stagger">
            {STARTING_POINTS.items.map((p) => (
              <PackageCard
                key={p.title + p.badge}
                badge={p.badge}
                title={p.title}
                description={p.description}
                note={p.note}
                from={p.from}
                priceAccent={p.priceAccent}
                price={
                  <>
                    {p.price} {'priceSuffix' in p && <small>{p.priceSuffix}</small>}
                  </>
                }
                button={{ label: p.button.label, variant: p.button.variant, href: p.badge === 'Free' ? site.bookingUrl : '/contact' }}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Sectors */}
      <section className="section section--dark" data-theme="dark">
        <div className="container">
          <div className="section__head">
            <h2 className="h-section" data-reveal="split">
              {SECTORS.title}
            </h2>
          </div>
          <div className="grid grid--4" data-reveal="stagger">
            {SECTORS.items.map((s) => (
              <article key={s.title} className="sector-card">
                <div className="sector-card__img">
                  <StaticImg name={s.image} width={s.w} height={s.h} sizes="(min-width: 1200px) 25vw, (min-width: 768px) 50vw, 100vw" />
                </div>
                <div className="sector-card__text">
                  <h3 className="t-title">{s.title}</h3>
                  <p className="sector-card__desc">{s.desc}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <FaqSection title={HOME_FAQ.title} items={HOME_FAQ.items} />
      <CtaSection submitLabel={HOME_CTA.submitLabel} />
    </>
  )
}
