'use client'

import { Icon } from './Icon'
import { useAnimatedDetails } from './useAnimatedDetails'

/** One FAQ row: the whole row toggles; the panel grows in height, then the answer fades up. */
export function FaqRow({ question, answer, defaultOpen }: { question: string; answer: string; defaultOpen?: boolean }) {
  const { ref, toggle } = useAnimatedDetails()

  return (
    <details ref={ref} className="faq__item" open={defaultOpen}>
      <summary className="faq__q" onClick={toggle}>
        <span>{question}</span>
        <Icon name="chevron-down" className="faq__chevron" />
      </summary>
      <div className="faq__body" data-panel>
        <p className="faq__a" data-panel-content>
          {answer}
        </p>
      </div>
    </details>
  )
}
