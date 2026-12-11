import { Faq, FaqJsonLd, type FaqItem } from '../Faq'
import type { ReactNode } from 'react'

/** Centred FAQ (home/contact) or two-column FAQ (service pages). */
export function FaqSection({
  title,
  items,
  split,
  className,
}: {
  title: ReactNode
  items: FaqItem[]
  split?: boolean
  className?: string
}) {
  if (!items.length) return null
  return (
    <section className={className ? `section ${className}` : 'section'} data-theme="light">
      <div className="container">
        {split ? (
          <div className="split-head">
            <h2 className="h-section">{title}</h2>
            <Faq items={items} wide />
          </div>
        ) : (
          <>
            <div className="section__head section__head--center">
              <h2 className="h-section" data-reveal="split">
                {title}
              </h2>
            </div>
            <Faq items={items} />
          </>
        )}
      </div>
      <FaqJsonLd items={items} />
    </section>
  )
}
