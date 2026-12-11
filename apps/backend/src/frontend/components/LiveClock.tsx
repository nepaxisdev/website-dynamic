'use client'

import { useEffect, useState } from 'react'

function parts(timeZone: string) {
  const p = new Intl.DateTimeFormat('en-US', { timeZone, hour: '2-digit', minute: '2-digit', hour12: true }).formatToParts(new Date())
  const get = (t: string) => p.find((x) => x.type === t)?.value ?? ''
  return { time: `${get('hour')}:${get('minute')}`, ampm: get('dayPeriod').toLowerCase() }
}

/** Current local time in a city, updated every 15 seconds. */
export function LiveClock({ timeZone, label }: { timeZone: string; label: string }) {
  const [now, setNow] = useState<{ time: string; ampm: string } | null>(null)
  useEffect(() => {
    const tick = () => setNow(parts(timeZone))
    tick()
    const id = setInterval(tick, 15_000)
    return () => clearInterval(id)
  }, [timeZone])

  return (
    <p className="clock" aria-label={now ? `Local time in ${label}: ${now.time} ${now.ampm}` : `Local time in ${label}`}>
      <span className="clock__time" suppressHydrationWarning>
        {now?.time ?? '--:--'}
      </span>
      <span className="clock__ampm">{now?.ampm ?? 'am'}</span>
    </p>
  )
}
