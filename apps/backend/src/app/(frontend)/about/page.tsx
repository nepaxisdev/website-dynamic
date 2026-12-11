import type { Metadata } from 'next'
import localFont from 'next/font/local'
import { Button } from '@/frontend/components/Button'
import { AboutMotion } from '@/frontend/components/about/AboutMotion'
import { CUBES_SVG, DIAMONDS_SVG, NEPAL_SVG, WORDMARK_SVG } from '@/frontend/components/about/svgs'
import { ABOUT, CAPABILITIES } from '@/frontend/content/about'
import { getSite } from '@/frontend/lib/site'

// v1 about page typeface, scoped to this page only
const spaceMono = localFont({
  src: [
    { path: '../fonts/space-mono-regular.woff2', weight: '400' },
    { path: '../fonts/space-mono-bold.woff2', weight: '700' },
  ],
  variable: '--font-space-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'About Us',
  description: ABOUT.intro,
  alternates: { canonical: '/about' },
}

function Svg({ html, className }: { html: string; className?: string }) {
  return <div className={className} aria-hidden="true" dangerouslySetInnerHTML={{ __html: html }} />
}

const capImg = (name: string) => `/images/v2/capabilities/${name}.webp`

export default async function AboutPage() {
  const site = await getSite()
  const brochure = site.brochures.extensive || site.brochures.brief || ABOUT.brochureFallback

  return (
    <AboutMotion className={`about ${spaceMono.variable}`}>
      <section className="about__dark about__header" data-theme="dark">
        <div className="container about__grid">
          <h2 className="about-label about__header-label" data-scramble>
            Who we are
          </h2>
          <div className="about__header-body">
            <div className="about__logo">
              <Svg html={WORDMARK_SVG} />
              <span className="sr-only">Nepaxis</span>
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

      <section className="about__dark about__why" data-theme="dark">
        <div className="container">
          <h2 className="about-label" data-scramble>
            Why we exist
          </h2>
          <div className="about__grid about__why-grid">
            <p className="about-title about__why-heading">{ABOUT.why.heading}</p>
            <p className="about-text about__why-paragraph">{ABOUT.why.text}</p>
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

      <section className="about__dark about__build" data-theme="dark">
        <div className="container">
          <h2 className="about-label" data-scramble>
            What we build
          </h2>
          <p className="about-title about__build-title">{ABOUT.build.title}</p>
          <ul className="about__what">
            {ABOUT.build.items.map((item) => (
              <li key={item} className="about__what-card">
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="about__capabilities" data-theme="light" aria-labelledby="capabilities-title">
        <div className="container">
          <h2 className="h-section about__capabilities-title" id="capabilities-title">
            Capabilities
          </h2>
          <div className="about__capabilities-grid">
            {/* Phone: one column */}
            <table className="cap-table cap-table--sm">
              <tbody>
                {CAPABILITIES.map((g) => [
                  <tr key={`${g.group}-h`}>
                    <th scope="colgroup">{g.group}</th>
                  </tr>,
                  <tr key={`${g.group}-d`}>
                    <td className="cap-table__text">{g.text}</td>
                  </tr>,
                  ...g.items.map((it) => (
                    <tr key={`${g.group}-${it.name}`}>
                      <td className="cap-table__item">{it.name}</td>
                    </tr>
                  )),
                ])}
              </tbody>
            </table>
            {/* Tablet and up: description beside the service list, image follows the cursor */}
            <table className="cap-table cap-table--md">
              <tbody>
                {CAPABILITIES.map((g) => [
                  <tr key={`${g.group}-h`}>
                    <th colSpan={2} scope="colgroup">
                      {g.group}
                    </th>
                  </tr>,
                  ...g.items.map((it, i) => (
                    <tr key={`${g.group}-${it.name}`}>
                      {i === 0 && (
                        <td rowSpan={g.items.length} className="cap-table__text">
                          {g.text}
                        </td>
                      )}
                      <td className="cap-table__item" data-img={capImg(it.img)}>
                        <span className="cap-table__label">{it.name}</span>
                      </td>
                    </tr>
                  )),
                ])}
              </tbody>
            </table>
            <aside className="about__brochure">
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
          <h2 className="about__approach-text">
            {ABOUT.approach.map((line) => (
              <span key={line} className="about__approach-line">
                {line}
              </span>
            ))}
          </h2>
        </div>
      </section>

      <section className="about__dark about__operating" data-theme="dark">
        <div className="container">
          <h2 className="about-label" data-scramble>
            Operating Model
          </h2>
          <div className="about__grid about__operating-grid">
            {ABOUT.operating.map((m) => (
              <div key={m.place} className="about__model">
                <h3 className="about__model-place">{m.place}</h3>
                <p className="about__model-text">{m.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="about__dark about__drive" data-theme="dark">
        <div className="container about__drive-inner">
          <p className="about-text about__drive-paragraph">{ABOUT.drive.lead}</p>
          <blockquote className="about-title about-title--lg about__drive-quote">{ABOUT.drive.quote}</blockquote>
          <p className="about-text about__drive-paragraph">{ABOUT.drive.close}</p>
        </div>
      </section>
    </AboutMotion>
  )
}
