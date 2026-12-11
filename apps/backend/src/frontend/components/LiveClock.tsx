'use client'

import { gsap } from 'gsap'
import { useEffect, useRef, useState } from 'react'

type Parts = { hrs: string; mins: string; secs: string; ampm: string }

function parts(timeZone: string): Parts {
  const p = new Intl.DateTimeFormat('en-US', {
    timeZone,
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: true,
  }).formatToParts(new Date())
  const get = (t: string) => p.find((x) => x.type === t)?.value ?? ''
  return { hrs: get('hour'), mins: get('minute'), secs: get('second'), ampm: get('dayPeriod').toLowerCase() }
}

/** One segment of the clock: the old value rises and fades out, the new one rises in from below. */
function FlipUnit({ value, className }: { value: string | undefined; className: string }) {
  const face = useRef<HTMLSpanElement>(null)
  const shown = useRef<string | null>(null)

  useEffect(() => {
    const el = face.current
    if (!el || value === undefined || value === shown.current) return
    const first = shown.current === null
    shown.current = value
    const set = () => {
      el.textContent = value
    }
    if (first || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.killTweensOf(el)
      gsap.set(el, { yPercent: 0, autoAlpha: 1 })
      set()
      return
    }
    gsap.killTweensOf(el)
    gsap
      .timeline()
      .to(el, { yPercent: -60, autoAlpha: 0, duration: 0.18, ease: 'power2.in' })
      .add(set)
      .fromTo(el, { yPercent: 60, autoAlpha: 0 }, { yPercent: 0, autoAlpha: 1, duration: 0.28, ease: 'power2.out' })
  }, [value])

  useEffect(() => () => gsap.killTweensOf(face.current), [])

  return (
    <span className={`clock__unit ${className}`}>
      {/* The text is owned by the effect above so the swap can happen mid-animation */}
      <span ref={face} className="clock__face">
        --
      </span>
    </span>
  )
}

/** Current local time in a city, ticking every second; changed segments slide up and fade. */
export function LiveClock({ timeZone, label }: { timeZone: string; label: string }) {
  const [now, setNow] = useState<Parts | null>(null)
  useEffect(() => {
    let id: ReturnType<typeof setTimeout>
    const tick = () => {
      setNow(parts(timeZone))
      // Land just after the next whole second so the seconds never skip
      id = setTimeout(tick, 1000 - (Date.now() % 1000) + 20)
    }
    tick()
    return () => clearTimeout(id)
  }, [timeZone])

  return (
    <p className="clock" aria-label={now ? `Local time in ${label}: ${now.hrs}:${now.mins} ${now.ampm}` : `Local time in ${label}`}>
      <span className="clock__time">
        <FlipUnit value={now?.hrs} className="clock__hrs" />
        <span className="clock__sep">:</span>
        <FlipUnit value={now?.mins} className="clock__mins" />
      </span>
      <FlipUnit value={now?.secs} className="clock__secs" />
      <span className="clock__ampm">{now?.ampm ?? 'am'}</span>
    </p>
  )
}
