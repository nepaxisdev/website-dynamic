import { Button } from '@/frontend/components/Button'
import { CtaSection } from '@/frontend/components/CtaSection'
import { Icon } from '@/frontend/components/Icon'
import { StaticImg } from '@/frontend/components/Img'
import { LiveClock } from '@/frontend/components/LiveClock'
import { NumCard } from '@/frontend/components/cards/NumCard'
import { PackageCard } from '@/frontend/components/cards/PackageCard'
import { FaqSection } from '@/frontend/components/sections/FaqSection'
import { ServicesGrid } from '@/frontend/components/sections/ServicesGrid'
import { COMPARISON, HERO, HOME_FAQ, PAIN_POINTS, PROCESS, SECTORS, STARTING_POINTS, VALUE_PROPS } from '@/frontend/content/home'
import { serviceSummaries } from '@/frontend/content/services'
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
          </div>
          <div className="hero__cards" data-reveal="stagger">
            {HERO.locations.map((loc, i) => (
              <article key={loc.key} className="loc-card">
                <div className="loc-card__top">
                  <div className="loc-card__bg">
                    <StaticImg name={loc.image} width={1600} height={1600} sizes="(min-width: 1024px) 50vw, 100vw" priority={i === 0} />
                  </div>
                  <div>
                    <p className="loc-card__label">{loc.label}</p>
                    <h2 className="loc-card__city">{loc.city}</h2>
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
          <h2 className="h-section pain__title" data-reveal="split">
            {PAIN_POINTS.title} <span className="c-accent">{PAIN_POINTS.accent}</span>
          </h2>
          <div className="grid grid--4" data-reveal="stagger">
            {PAIN_POINTS.items.map((p) => (
              <article key={p.title} className="pain__card">
                <div className="pain__problem">
                  <h3 className="t-title">{p.title}</h3>
                  <p className="t-small">{p.desc}</p>
                </div>
                <div className="pain__fix">
                  <Icon name="square-arrow-down" className="pain__arrow" />
                  {p.fix}
                </div>
              </article>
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
      <section className="section section--line-bottom-light compare" data-theme="light">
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
          <div className="compare__scroll" data-reveal="fade">
            <table className="compare__table">
              <colgroup>
                {COMPARISON.columns.map((c, i) => (
                  <col key={i} />
                ))}
              </colgroup>
              <thead>
                <tr>
                  {COMPARISON.columns.map((c, i) => (
                    <th key={i} scope="col">
                      {c || <span className="sr-only">Criteria</span>}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {COMPARISON.rows.map(([label, ...cells]) => (
                  <tr key={label}>
                    <th scope="row">{label}</th>
                    {cells.map((c, i) => (
                      <td key={i}>{c}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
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
      <div className="band" data-theme="light">
        <div className="container">
          <h2 className="h-section band__title" data-reveal="split">
            {PROCESS.title}
          </h2>
          <p className="t-small band__text">{PROCESS.sub}</p>
        </div>
      </div>
      <section className="section section--grey process" data-theme="light" aria-label="How we work">
        <div className="container">
          <div className="process__grid" data-reveal="stagger">
            {PROCESS.steps.map((s, i) => (
              <NumCard key={s.title} index={i + 1} title={s.title} description={s.desc} />
            ))}
          </div>
        </div>
      </section>

      {/* Services */}
      <section id="services" className="section" data-theme="light">
        <div className="container">
          <div className="section__head section__head--split">
            <h2 className="h-section" data-reveal="split">
              One partner for everything digital
            </h2>
            <p className="t-small c-grey">Our Services</p>
          </div>
          <ServicesGrid services={serviceSummaries(services)} />
          <div className="section__footer">
            <Button href="/services" variant="secondary" icon="circle-arrow-right">
              View all our services
            </Button>
          </div>
        </div>
      </section>

      {/* Starting points */}
      <section className="section section--grey section--line-top starts" data-theme="light">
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
          <div className="sectors__head">
            <h2 className="h-section" data-reveal="split">
              {SECTORS.title}
            </h2>
            <p className="t-body-lg">{SECTORS.sub}</p>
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
      <CtaSection />
    </>
  )
}
