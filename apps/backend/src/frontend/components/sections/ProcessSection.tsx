import { NumCard } from '../cards/NumCard'

type Props = { title: string; sub?: string; steps: { title: string; desc: string }[]; id?: string }

/** Green heading band with the numbered process cards flush underneath. */
export function ProcessSection({ title, sub, steps, id }: Props) {
  return (
    <>
      <div id={id} className="band" data-theme="light">
        <div className="container">
          <h2 className="h-section band__title" data-reveal="split">
            {title}
          </h2>
          {sub && <p className="t-small band__text">{sub}</p>}
        </div>
      </div>
      <section className="section section--grey process" data-theme="light" aria-label={title}>
        <div className="container">
          <div className="process__grid" data-reveal="stagger">
            {steps.map((s, i) => (
              <NumCard key={s.title} index={i + 1} title={s.title} description={s.desc} />
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
