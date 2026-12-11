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

/** One segment of the clock: flips down to the new value whenever it changes. */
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
      gsap.set(el, { rotationX: 0 })
      set()
      return
    }
    gsap.killTweensOf(el)
    gsap
      .timeline()
      .to(el, { rotationX: -90, duration: 0.16, ease: 'power1.in' })
      .add(set)
      .fromTo(el, { rotationX: 90 }, { rotationX: 0, duration: 0.26, ease: 'back.out(1.6)' })
  }, [value])

  useEffect(() => () => gsap.killTweensOf(face.current), [])

  return (
    <span className={`clock__unit ${className}`}>
      {/* The text is owned by the effect above so the flip can swap it mid-animation */}
      <span ref={face} className="clock__face">
        --
      </span>
    </span>
  )
}

/** Current local time in a city, ticking every second with a flip on each changed segment. */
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
      <FlipUnit value={now?.hrs} className="clock__hrs" />
      <FlipUnit value={now?.mins} className="clock__mins" />
      <FlipUnit value={now?.secs} className="clock__secs" />
      <span className="clock__ampm">{now?.ampm ?? 'am'}</span>
    </p>
  )
}
