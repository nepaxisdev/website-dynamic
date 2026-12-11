import { Icon } from './Icon'

export type FaqItem = { question: string; answer: string }

/** Accordion built on native <details>, so it works without JavaScript. */
export function Faq({ items, wide }: { items: FaqItem[]; wide?: boolean }) {
  return (
    <div className={`faq${wide ? ' faq--wide' : ''}`} data-reveal="stagger">
      {items.map((item, i) => (
        <details key={item.question} className="faq__item" open={i === 0}>
          <summary className="faq__q">
            <span>{item.question}</span>
            <Icon name="chevron-down" className="faq__chevron" />
          </summary>
          <p className="faq__a">{item.answer}</p>
        </details>
      ))}
    </div>
  )
}

/** FAQ structured data for search engines. */
export function FaqJsonLd({ items }: { items: FaqItem[] }) {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((i) => ({ '@type': 'Question', name: i.question, acceptedAnswer: { '@type': 'Answer', text: i.answer } })),
  }
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />
}
