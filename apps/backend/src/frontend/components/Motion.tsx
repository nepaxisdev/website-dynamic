'use client'

import { usePathname } from 'next/navigation'
import { useEffect, useLayoutEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { ScrollSmoother } from 'gsap/ScrollSmoother'
import { SplitText } from 'gsap/SplitText'

gsap.registerPlugin(ScrollTrigger, ScrollSmoother, SplitText)

const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect
const HEADER_OFFSET = 76

/**
 * Site-wide motion. Kept subtle on purpose:
 * - ScrollSmoother (desktop, fine pointer only)
 * - [data-reveal="split"]   headings rise line by line
 * - [data-reveal="fade"]    fade + small rise
 * - [data-reveal="stagger"] children fade in one after another
 * Everything is skipped when the user prefers reduced motion.
 */
export function Motion({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const smoother = useRef<ScrollSmoother | null>(null)

  useIsoLayoutEffect(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference) and (pointer: fine) and (min-width: 1024px)', () => {
      smoother.current = ScrollSmoother.create({ wrapper: '#smooth-wrapper', content: '#smooth-content', smooth: 0.9, effects: false, normalizeScroll: false })
      return () => {
        smoother.current?.kill()
        smoother.current = null
      }
    })
    return () => mm.revert()
  }, [])

  useIsoLayoutEffect(() => {
    const mm = gsap.matchMedia()
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const splits: SplitText[] = []

      gsap.utils.toArray<HTMLElement>('[data-reveal="split"]').forEach((el) => {
        const split = SplitText.create(el, { type: 'lines', mask: 'lines', linesClass: 'split-line' })
        splits.push(split)
        gsap.from(split.lines, {
          yPercent: 100,
          duration: 0.8,
          ease: 'power3.out',
          stagger: 0.08,
          scrollTrigger: { trigger: el, start: 'top 88%', once: true },
        })
      })

      gsap.utils.toArray<HTMLElement>('[data-reveal="fade"]').forEach((el) => {
        gsap.from(el, { autoAlpha: 0, y: 24, duration: 0.8, ease: 'power2.out', scrollTrigger: { trigger: el, start: 'top 88%', once: true } })
      })

      gsap.utils.toArray<HTMLElement>('[data-reveal="stagger"]').forEach((el) => {
        gsap.from(el.children, {
          autoAlpha: 0,
          y: 16,
          duration: 0.6,
          ease: 'power2.out',
          stagger: 0.07,
          scrollTrigger: { trigger: el, start: 'top 88%', once: true },
        })
      })

      return () => splits.forEach((s) => s.revert())
    })

    // Jump to hash targets (e.g. /#approach) once the page is laid out
    const id = requestAnimationFrame(() => {
      ScrollTrigger.refresh()
      const hash = window.location.hash
      if (hash && document.querySelector(hash)) {
        if (smoother.current) smoother.current.scrollTo(hash, false, `top ${HEADER_OFFSET}px`)
        else document.querySelector(hash)?.scrollIntoView()
      } else {
        smoother.current?.scrollTo(0, false)
      }
    })

    return () => {
      cancelAnimationFrame(id)
      mm.revert()
    }
  }, [pathname])

  // Same-page hash links go through the smoother
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as HTMLElement).closest('a')
      if (!a || !smoother.current) return
      const url = new URL(a.href, window.location.href)
      if (url.pathname === window.location.pathname && url.hash && document.querySelector(url.hash)) {
        e.preventDefault()
        smoother.current.scrollTo(url.hash, true, `top ${HEADER_OFFSET}px`)
        history.replaceState(null, '', url.hash)
      }
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])

  return (
    <div id="smooth-wrapper">
      <div id="smooth-content">{children}</div>
    </div>
  )
}
