'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ScrollSmoother } from 'gsap/ScrollSmoother'

gsap.registerPlugin(ScrollTrigger, ScrollSmoother)

/**
 * Keeps its child in view while the rail (its parent column) scrolls past.
 * CSS `position: sticky` handles normal scrolling; when ScrollSmoother is on (desktop) the page content is
 * transformed and sticky stops working, so the child is pinned with ScrollTrigger instead.
 */
export function StickyRail({ children, className }: { children: React.ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    const rail = el?.parentElement
    if (!el || !rail) return
    let st: ScrollTrigger | undefined
    // Wait a frame so the smoother (created by the layout) exists before deciding.
    const raf = requestAnimationFrame(() => {
      if (!ScrollSmoother.get()) return
      const top = parseFloat(getComputedStyle(el).top) || 0
      st = ScrollTrigger.create({
        trigger: el,
        pin: true,
        pinSpacing: false,
        start: `top top+=${top}`,
        endTrigger: rail,
        end: () => `bottom top+=${top + el.offsetHeight}`,
        invalidateOnRefresh: true,
      })
      ScrollTrigger.refresh()
    })
    return () => {
      cancelAnimationFrame(raf)
      st?.kill()
    }
  }, [])

  return (
    <div ref={ref} className={['sticky-rail', className].filter(Boolean).join(' ')}>
      {children}
    </div>
  )
}
