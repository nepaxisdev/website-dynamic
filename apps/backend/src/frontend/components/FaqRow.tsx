'use client'

import { useRef } from 'react'
import { gsap } from 'gsap'
import { Icon } from './Icon'

/** One FAQ row: the whole row toggles; the panel grows in height, then the answer fades up. */
export function FaqRow({ question, answer, defaultOpen }: { question: string; answer: string; defaultOpen?: boolean }) {
  const ref = useRef<HTMLDetailsElement>(null)
  const busy = useRef(false)

  const toggle = (e: React.MouseEvent) => {
    const el = ref.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    e.preventDefault()
    if (busy.current) return
    busy.current = true
    const body = el.querySelector<HTMLElement>('.faq__body')!
    const text = el.querySelector<HTMLElement>('.faq__a')!
    const done = () => {
      gsap.set(body, { clearProps: 'height,overflow' })
      busy.current = false
    }

    if (!el.open) {
      el.open = true
      gsap.set(body, { height: 0, overflow: 'hidden' })
      gsap.set(text, { autoAlpha: 0, y: 12 })
      gsap
        .timeline({ onComplete: done })
        .to(body, { height: 'auto', duration: 0.4, ease: 'power2.out' })
        .to(text, { autoAlpha: 1, y: 0, duration: 0.35, ease: 'power2.out' }, 0.15)
    } else {
      gsap
        .timeline({ onComplete: () => { el.open = false; gsap.set(text, { clearProps: 'all' }); done() } })
        .to(text, { autoAlpha: 0, duration: 0.15 })
        .to(body, { height: 0, overflow: 'hidden', duration: 0.3, ease: 'power2.inOut' }, 0.05)
    }
  }

  return (
    <details ref={ref} className="faq__item" open={defaultOpen}>
      <summary className="faq__q" onClick={toggle}>
        <span>{question}</span>
        <Icon name="chevron-down" className="faq__chevron" />
      </summary>
      <div className="faq__body">
        <p className="faq__a">{answer}</p>
      </div>
    </details>
  )
}
