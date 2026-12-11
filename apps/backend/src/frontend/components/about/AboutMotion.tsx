'use client'

import { useEffect, useRef } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { SplitText } from 'gsap/SplitText'
import { ScrambleTextPlugin } from 'gsap/ScrambleTextPlugin'
import { initFloatingImages } from './floatingImages'

gsap.registerPlugin(ScrollTrigger, SplitText, ScrambleTextPlugin)

const scramble = (chars = 'upperCase', speed = 0.4) => ({ text: '{original}', chars, revealDelay: 0.5, speed })

/** The v1 about page animations (scramble labels, line splits, animated SVGs, hover images), scoped to the page. */
export function AboutMotion({ className, children }: { className?: string; children: React.ReactNode }) {
  const root = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = root.current
    if (!el) return
    const mm = gsap.matchMedia()

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const splits: SplitText[] = []
      const split = (target: string, vars: SplitText.Vars) => {
        const node = el.querySelector(target)
        if (!node) return null
        const s = SplitText.create(node, { mask: 'lines', ...vars })
        splits.push(s)
        return s
      }
      const q = gsap.utils.selector(el)

      // Section labels scramble in
      q('[data-scramble]').forEach((label) => {
        gsap.from(label, {
          opacity: 0,
          duration: 0.8,
          scrambleText: scramble('upperAndLowerCase'),
          scrollTrigger: { trigger: label, start: 'top 85%', once: true },
        })
      })

      // Header
      const header = gsap.timeline({ delay: 0.2 })
      header.from(q('.about__logo'), { opacity: 0, duration: 0.5, ease: 'power2.in' }, 0)
      const intro = split('.about__intro-paragraph', { type: 'lines' })
      if (intro) header.from(intro.lines, { opacity: 0, yPercent: 60, duration: 1, stagger: 0.1, ease: 'power2.out' }, 0.2)

      // Introduction
      gsap.from(q('.about__diamonds'), {
        opacity: 0,
        y: -30,
        ease: 'power2.out',
        scrollTrigger: { trigger: q('.about__introduction')[0], start: 'top 80%', once: true },
      })
      const introTitle = split('.about__introduction-title', { type: 'lines' })
      if (introTitle)
        gsap.to(introTitle.lines, {
          scrambleText: scramble(),
          stagger: { from: 'center', each: 0.1 },
          scrollTrigger: { trigger: introTitle.lines[0] as Element, start: 'top 75%', once: true },
        })

      // Animated diamonds loop
      gsap.set(q('.dv'), { transformOrigin: 'center center' })
      gsap
        .timeline({ scrollTrigger: { trigger: q('#diamondsSVG')[0], start: 'top 50%', once: true } })
        .fromTo(
          q('.dh'),
          { opacity: 0.5, yPercent: 5 },
          { opacity: 1, yPercent: -5, duration: 1, yoyo: true, repeat: -1, repeatDelay: 0.4, stagger: { each: 0.1, from: 'end', repeat: -1 } },
        )
        .fromTo(q('.dv'), { opacity: 0 }, { opacity: 0.2, duration: 0.5 }, 0)

      // Why we exist
      const why = gsap.timeline({ scrollTrigger: { trigger: q('.about__why')[0], start: 'top 70%', once: true } })
      const whyHeading = split('.about__why-heading', { type: 'lines,words' })
      if (whyHeading) why.from(whyHeading.words, { opacity: 0, scrambleText: { ...scramble(), speed: 2, revealDelay: 0.2 }, stagger: { amount: 0.8 }, duration: 0.8 }, 0.2)
      const whyText = split('.about__why-paragraph', { type: 'lines' })
      if (whyText) why.from(whyText.lines, { opacity: 0, yPercent: 60, duration: 1, stagger: 0.1, ease: 'power2.out' }, 0.6)

      // Nepal
      gsap
        .timeline({ scrollTrigger: { trigger: q('.about__nepal')[0], start: 'top 50%', once: true } })
        .from(q('.about__nepal-title'), { opacity: 0, duration: 1 }, 0.2)
        .from(q('.about__nepal-paragraph'), { opacity: 0, duration: 1 }, 0.4)
        .from(q('#flag'), { opacity: 0, duration: 0.8 }, 0.4)
        .from(q('#rightAngleBracket'), { opacity: 0, yPercent: -10, duration: 0.4 }, 0.6)
        .from(q('#slash'), { opacity: 0, rotateZ: -10, transformOrigin: 'center center', duration: 0.8 }, 0.8)
        .from(q('#leftAngleBracket'), { opacity: 0, yPercent: -10, duration: 0.4 }, 1)

      // Builders + cubes
      const cubes = q('.cube-svg')
      const builders = gsap.timeline({
        scrollTrigger: { trigger: q('.about__builders')[0], start: 'top 75%', once: true },
        onComplete: () => {
          gsap.to(cubes, { opacity: 0.2, yPercent: -10, duration: 0.6, yoyo: true, repeat: -1, repeatDelay: 0.2, ease: 'sine.out', stagger: { amount: 0.4 } })
        },
      })
      builders.from(cubes, { opacity: 0, xPercent: -50, duration: 0.6, stagger: { amount: 0.2 }, ease: 'circ.out' }, 0.3)
      const buildersTitle = split('.about__builders-title', { type: 'lines,words,chars' })
      if (buildersTitle) builders.from(buildersTitle.chars, { opacity: 0, yPercent: 100, ease: 'power3.out', stagger: { amount: 0.5, from: 'end' } }, 0.6)

      // What we build
      gsap.from(q('.about__build-title'), { opacity: 0, yPercent: -10, duration: 0.6, scrollTrigger: { trigger: q('.about__build')[0], start: 'top 80%', once: true } })
      gsap.from(q('.about__what-card'), {
        opacity: 0,
        xPercent: 10,
        duration: 0.4,
        ease: 'sine.out',
        stagger: { each: 0.1, from: 'random' },
        scrollTrigger: { trigger: q('.about__what')[0], start: 'top 80%', once: true },
      })

      // Approach lines fill in as you scroll
      q('.about__approach-line').forEach((line) => {
        gsap.to(line, { backgroundSize: '100%', ease: 'none', scrollTrigger: { trigger: line, start: 'center 80%', end: 'center 30%', scrub: true } })
      })

      // Operating model
      gsap.from(q('.about__model'), { opacity: 0, x: -40, duration: 0.6, stagger: 0.2, scrollTrigger: { trigger: q('.about__operating-grid')[0], start: 'top 75%', once: true } })

      // Drive
      q('.about__drive-paragraph').forEach((p) => {
        gsap.from(p, { opacity: 0, duration: 1, scrollTrigger: { trigger: p, start: 'top 80%', once: true } })
      })
      const quote = split('.about__drive-quote', { type: 'chars,words,lines' })
      if (quote)
        gsap.from(quote.chars, {
          yPercent: 200,
          ease: 'sine.out',
          stagger: { each: 0.02, from: 'random' },
          scrollTrigger: { trigger: q('.about__drive-quote')[0], start: 'top 80%', once: true },
        })

      return () => splits.forEach((s) => s.revert())
    })

    // Capability hover images: only with a real mouse
    mm.add('(hover: hover) and (pointer: fine) and (min-width: 768px)', () => {
      const floating = initFloatingImages(el.querySelector('.cap-table--md'))
      return () => floating?.destroy()
    })

    return () => mm.revert()
  }, [])

  return (
    <div ref={root} className={className}>
      {children}
    </div>
  )
}
