export type Fact = { label: string; value: string; big?: boolean }

/** Key facts in a grid: internal lines only on dark sections, bordered tiles with `light`. `big` sets the value as a large figure. */
export function FactGrid({ facts, light }: { facts: Fact[]; light?: boolean }) {
  return (
    <dl className={`fact-grid${light ? ' fact-grid--light' : ''}`} data-reveal="stagger">
      {facts.map((f) => (
        <div key={f.label} className="fact-tile">
          <dt className="fact-tile__label">{f.label}</dt>
          <dd className={f.big ? 'fact-tile__figure' : 'fact-tile__value'}>{f.value}</dd>
        </div>
      ))}
    </dl>
  )
}
