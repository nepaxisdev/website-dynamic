'use client'

import { useCallback, useLayoutEffect, useRef, useState } from 'react'

type Props = { children: React.ReactNode; lines?: number; label: string; className?: string }

/**
 * Wrapping list of filter chips capped at `lines` rows. When it overflows, the last row ends with a
 * "N more" chip ("N more selected" when hidden chips are active) that expands the list; "Show less" collapses it.
 * Without JavaScript every chip simply shows.
 */
export function ChipOverflow({ children, lines = 3, label, className = 'chip-list' }: Props) {
  const ref = useRef<HTMLElement>(null)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const [expanded, setExpanded] = useState(false)
  const [overflows, setOverflows] = useState(false)
  const lastWidth = useRef(0)

  const fit = useCallback(() => {
    const nav = ref.current
    const toggle = toggleRef.current
    if (!nav || !toggle) return
    const items = Array.from(nav.querySelectorAll<HTMLElement>(':scope > .chip:not(.chip--more)'))
    items.forEach((i) => (i.hidden = false))
    toggle.hidden = true

    const rowTops = [...new Set(items.map((i) => i.offsetTop))].sort((a, b) => a - b)
    const tooMany = rowTops.length > lines
    setOverflows(tooMany)
    if (!tooMany) return

    toggle.hidden = false
    if (expanded) {
      toggle.textContent = 'Show less'
      return
    }

    // Hide everything past the last allowed row, then make room on that row for the toggle
    const lastRow = rowTops[lines - 1]
    items.forEach((i) => {
      if (i.offsetTop > lastRow) i.hidden = true
    })
    const label = () => {
      const hidden = items.filter((i) => i.hidden)
      const selected = hidden.filter((i) => i.getAttribute('aria-current') === 'true').length
      toggle.textContent = selected ? `${selected} more selected` : `${hidden.length} more`
    }
    label()
    const visible = items.filter((i) => !i.hidden)
    while (toggle.offsetTop > lastRow && visible.length > 1) {
      visible.pop()!.hidden = true
      label()
    }
  }, [expanded, lines])

  useLayoutEffect(() => {
    fit()
    const nav = ref.current
    if (!nav) return
    lastWidth.current = nav.clientWidth
    const ro = new ResizeObserver(() => {
      if (nav.clientWidth === lastWidth.current) return
      lastWidth.current = nav.clientWidth
      fit()
    })
    ro.observe(nav)
    return () => ro.disconnect()
  }, [fit])

  return (
    <nav ref={ref} className={className} aria-label={label}>
      {children}
      <button
        ref={toggleRef}
        type="button"
        className="chip chip--more"
        hidden
        aria-expanded={overflows ? expanded : undefined}
        onClick={() => setExpanded((v) => !v)}
      />
    </nav>
  )
}
