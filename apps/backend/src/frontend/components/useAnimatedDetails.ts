'use client'

import { useRef } from 'react'
import { gsap } from 'gsap'

/**
 * Animated open/close for a native <details>: the [data-panel] grows in height, then [data-panel-content] fades up.
 * Without JavaScript, or with reduced motion, the browser's own toggle is used.
 */
export function useAnimatedDetails() {
  const ref = useRef<HTMLDetailsElement>(null)
  const busy = useRef(false)

  const toggle = (e: React.MouseEvent) => {
    const el = ref.current
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    e.preventDefault()
    if (busy.current) return
    busy.current = true
    const body = el.querySelector<HTMLElement>('[data-panel]')!
    const content = el.querySelector<HTMLElement>('[data-panel-content]')!
    const done = () => {
      gsap.set(body, { clearProps: 'height,overflow' })
      busy.current = false
    }

    if (!el.open) {
      el.open = true
      gsap.set(body, { height: 0, overflow: 'hidden' })
      gsap.set(content, { autoAlpha: 0, y: 12 })
      gsap
        .timeline({ onComplete: done })
        .to(body, { height: 'auto', duration: 0.4, ease: 'power2.out' })
        .to(content, { autoAlpha: 1, y: 0, duration: 0.35, ease: 'power2.out' }, 0.15)
    } else {
      gsap
        .timeline({ onComplete: () => { el.open = false; gsap.set(content, { clearProps: 'all' }); done() } })
        .to(content, { autoAlpha: 0, duration: 0.15 })
        .to(body, { height: 0, overflow: 'hidden', duration: 0.3, ease: 'power2.inOut' }, 0.05)
    }
  }

  return { ref, toggle }
}
