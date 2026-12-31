import type { Metadata } from 'next'
import Link from 'next/link'
import { Button } from '@/frontend/components/Button'
import { AboutCube } from '@/frontend/components/about/AboutCube'
import { AboutMotion } from '@/frontend/components/about/AboutMotion'
import { CUBES_SVG, DIAMONDS_SVG, NEPAL_SVG, WORDMARK_SVG } from '@/frontend/components/about/svgs'
import { CtaSection } from '@/frontend/components/CtaSection'
import { FactGrid } from '@/frontend/components/FactGrid'
import { StaticImg } from '@/frontend/components/Img'
import { FaqSection } from '@/frontend/components/sections/FaqSection'
import { ABOUT } from '@/frontend/content/about'
import { SERVICE_FALLBACKS } from '@/frontend/content/services'
import { getServices } from '@/frontend/lib/payload'
import { getSite } from '@/frontend/lib/site'

export const metadata: Metadata = {
  title: 'About Us',
  description: ABOUT.metaDescription,
  alternates: { canonical: '/about' },
}

function Svg({ html, className }: { html: string; className?: string }) {
  return <div className={className} aria-hidden="true" dangerouslySetInnerHTML={{ __html: html }} />
}

const capImg = (name: string) => `/images/v2/capabilities/${name}.webp`

export default async function AboutPage() {
  const [site, services] = await Promise.all([getSite(), getServices()])
  const brochure = site.brochures.extensive || site.brochures.brief || ABOUT.brochureFallback
  // Only link services that have a page
  const pages = new Set((services.length ? services : SERVICE_FALLBACKS).map((s) => s.slug))

  return (
    <>
      <AboutMotion className="about">
        <section className="about__dark about__header" data-theme="dark">
          <div className="container about__grid">
            <h1 className="about-label about__header-label" data-scramble>
              {ABOUT.title}
            </h1>
            <div className="about__header-body">
              <div className="about__logo" aria-hidden="true">
                <Svg html={WORDMARK_SVG} />
              </div>
              <p className="about-text about__intro-paragraph">{ABOUT.intro}</p>
            </div>
          </div>
        </section>

        <section className="about__dark about__introduction" data-theme="dark">
          <div className="container about__grid">
            <Svg html={DIAMONDS_SVG} className="about__diamonds" />
            <p className="about-title about__introduction-title">{ABOUT.introduction}</p>
          </div>
        </section>

        <section className="about__dark about__glance" data-theme="dark">
          <div className="container">
            <h2 className="about-label" data-scramble>
              {ABOUT.glance.label}
            </h2>
            <FactGrid facts={ABOUT.glance.facts} />
          </div>
        </section>

        <section className="about__dark about__why" data-theme="dark">
          <div className="container">
            <h2 className="about-label" data-scramble>
              {ABOUT.story.label}
            </h2>
            <div className="about__grid about__why-grid">
              <p className="about-title about__why-heading">{ABOUT.story.heading}</p>
              <p className="about-text about__why-paragraph">{ABOUT.story.text}</p>
              <figure className="about__founder">
                <blockquote>{ABOUT.story.quote}</blockquote>
                <figcaption>{ABOUT.story.by}</figcaption>
              </figure>
            </div>
          </div>
        </section>

        <section className="about__nepal" data-theme="light">
          <div className="container about__grid about__nepal-grid">
            <div className="about__nepal-art">
              <h2 className="about-label about-label--light" data-scramble>
                {ABOUT.nepal.label}
              </h2>
              <Svg html={NEPAL_SVG} className="about__nepal-svg" />
            </div>
            <div className="about__nepal-copy">
              <p className="about-title about__nepal-title">{ABOUT.nepal.title}</p>
              <p className="about-text about__nepal-paragraph">{ABOUT.nepal.text}</p>
            </div>
          </div>
        </section>

        <section className="about__dark about__builders" data-theme="dark">
          <div className="container about__grid about__builders-grid">
            <Svg html={CUBES_SVG} className="about__cubes" />
            <p className="about-title about-title--lg about__builders-title">{ABOUT.nepal.builders}</p>
          </div>
        </section>

        <section className="about__dark about__operating" data-theme="dark">
          <div className="container">
            <h2 className="about-label" data-scramble>
              {ABOUT.offices.label}
            </h2>
            <div className="about__grid about__operating-grid">
              {ABOUT.offices.items.map((m) => (
                <div key={m.place} className="about__model">
                  <h3 className="about__model-place">{m.place}</h3>
                  <p className="about__model-text">{m.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="about__capabilities" data-theme="light" aria-labelledby="capabilities-title">
          <div className="container">
            <h2 className="h-section about__capabilities-title" id="capabilities-title">
              {ABOUT.services.title}
            </h2>
            <div className="about__capabilities-grid">
              {/* From tablet up, an image follows the cursor over each name */}
              <ul className="about__services">
                {ABOUT.services.items.map((it) => (
                  <li key={it.slug} className="about__service">
                    <h3 className="about__service-name" data-img={capImg(it.img)}>
                      {pages.has(it.slug) ? (
                        <Link href={`/services/${it.slug}`} className="about__service-label">
                          {it.name}
                        </Link>
                      ) : (
                        <span className="about__service-label">{it.name}</span>
                      )}
                    </h3>
                    <p className="about__service-text">{it.text}</p>
                  </li>
                ))}
              </ul>
              <aside className="about__brochure">
                <AboutCube />
                <p className="t-body-lg c-grey">{ABOUT.brochureText}</p>
                <Button href={brochure} variant="black" icon="file-download" external download>
                  Download Brochure
                </Button>
              </aside>
            </div>
          </div>
        </section>

        <section className="about__dark about__approach" data-theme="dark">
          <div className="container">
            <h2 className="about-label" data-scramble>
              {ABOUT.work.label}
            </h2>
            <ul className="about__approach-list">
              {ABOUT.work.items.map((w) => (
                <li key={w.title}>
                  <h3 className="about__approach-text">
                    <span className="about__approach-line">{w.title}</span>
                  </h3>
                  <p className="about-text">{w.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="about__dark about__drive" data-theme="dark">
          <div className="container about__drive-inner">
            <p className="about-text about__drive-paragraph">{ABOUT.drive.lead}</p>
            <blockquote className="about-title about-title--lg about__drive-quote">{ABOUT.drive.quote}</blockquote>
          </div>
        </section>
      </AboutMotion>

      <section className="section section--grey team" data-theme="light">
        <div className="container">
          <div className="section__head">
            <h2 className="h-section" data-reveal="split">
              {ABOUT.team.title}
            </h2>
          </div>
          {ABOUT.team.groups.map((g) => (
            <div key={g.name} className="team__group">
              <h3 className="t-label">{g.name}</h3>
              <div className="grid grid--3" data-reveal="stagger">
                {g.people.map((p) => (
                  <article key={p.name} className="team-card">
                    {/* An empty panel holds the space until a photo is supplied */}
                    <div className="team-card__photo">
                      {p.photo && <StaticImg name={p.photo} width={1200} height={1600} alt={p.name} sizes="(min-width: 1200px) 417px, (min-width: 768px) 50vw, 100vw" />}
                    </div>
                    <div className="team-card__text">
                      <p className="t-small c-grey">{p.role}</p>
                      <h4 className="t-title">{p.name}</h4>
                      <p className="team-card__bio">{p.bio}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <FaqSection title={ABOUT.faq.title} items={ABOUT.faq.items} />
      <CtaSection heading={ABOUT.cta.heading} text={ABOUT.cta.text} />
    </>
  )
}
