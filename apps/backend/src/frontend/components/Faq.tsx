import { FaqRow } from './FaqRow'

export type FaqItem = { question: string; answer: string }

/** Accordion built on native <details> (works without JavaScript); FaqRow adds the open/close animation. */
export function Faq({ items, wide }: { items: FaqItem[]; wide?: boolean }) {
  return (
    <div className={`faq${wide ? ' faq--wide' : ''}`} data-reveal="stagger">
      {items.map((item, i) => (
        <FaqRow key={item.question} question={item.question} answer={item.answer} defaultOpen={i === 0} />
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
