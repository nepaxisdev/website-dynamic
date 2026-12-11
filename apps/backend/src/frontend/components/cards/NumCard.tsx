type Props = { index: number; title: string; description: string }

const pad = (n: number) => String(n).padStart(2, '0')

/** Numbered card used by the process row. */
export function NumCard({ index, title, description }: Props) {
  return (
    <article className="num-card">
      <p className="t-number" aria-hidden>
        {pad(index)}
      </p>
      <div className="num-card__text">
        <h3 className="t-title">{title}</h3>
        <p className="num-card__desc">{description}</p>
      </div>
    </article>
  )
}

/** Deliverable: numbered card + dark "Key Deliverable" bar. */
export function DeliverableCard({ index, title, description, keyDeliverable }: Props & { keyDeliverable?: string | null }) {
  return (
    <article className="deliverable-card">
      <NumCard index={index} title={title} description={description} />
      {keyDeliverable && (
        <p className="deliverable-card__key">
          <span>Key Deliverable: </span>
          {keyDeliverable}
        </p>
      )}
    </article>
  )
}

/** Timeline step with a duration badge (dark section). */
export function StepCard({ unit, value, title, description }: { unit: string; value: string; title: string; description: string }) {
  return (
    <article className="step-card">
      <p className="step-card__badge">
        <span>{unit}</span>
        <span>{value}</span>
      </p>
      <div className="num-card__text">
        <h3 className="t-title">{title}</h3>
        <p className="step-card__desc">{description}</p>
      </div>
    </article>
  )
}
