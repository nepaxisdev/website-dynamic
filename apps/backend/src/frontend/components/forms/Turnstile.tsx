'use client'

import { createContext, useContext, useEffect, useRef } from 'react'

type TurnstileApi = {
  render: (el: HTMLElement, opts: Record<string, unknown>) => string
  reset: (id: string) => void
  remove: (id: string) => void
}
declare global {
  interface Window {
    turnstile?: TurnstileApi
  }
}

const SiteKey = createContext<string | undefined>(undefined)

/** Makes the Turnstile site key (read on the server at runtime) available to the forms. */
export function TurnstileProvider({ siteKey, children }: { siteKey?: string; children: React.ReactNode }) {
  return <SiteKey.Provider value={siteKey || undefined}>{children}</SiteKey.Provider>
}

const SRC = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit'
let loading: Promise<TurnstileApi> | null = null
function loadTurnstile() {
  if (window.turnstile) return Promise.resolve(window.turnstile)
  loading ??= new Promise((resolve, reject) => {
    const s = document.createElement('script')
    s.src = SRC
    s.async = true
    s.onload = () => (window.turnstile ? resolve(window.turnstile) : reject(new Error('Turnstile did not load')))
    s.onerror = () => {
      loading = null
      reject(new Error('Turnstile did not load'))
    }
    document.head.appendChild(s)
  })
  return loading
}

/**
 * Cloudflare Turnstile check. Renders inside a <form>, where Cloudflare adds a hidden
 * `cf-turnstile-response` input. Mostly invisible: it only shows when a visitor needs a challenge.
 * Change `resetKey` after each submission so the next one gets a fresh token.
 */
export function Turnstile({ resetKey, className }: { resetKey?: unknown; className?: string }) {
  const siteKey = useContext(SiteKey)
  const ref = useRef<HTMLDivElement>(null)
  const widget = useRef<string | null>(null)

  useEffect(() => {
    if (!siteKey || !ref.current) return
    let cancelled = false
    loadTurnstile()
      .then((ts) => {
        if (cancelled || !ref.current) return
        widget.current = ts.render(ref.current, { sitekey: siteKey, appearance: 'interaction-only', theme: 'light', size: 'flexible' })
      })
      .catch((err) => console.error(err))
    return () => {
      cancelled = true
      if (widget.current) window.turnstile?.remove(widget.current)
      widget.current = null
    }
  }, [siteKey])

  useEffect(() => {
    if (resetKey !== undefined && widget.current) window.turnstile?.reset(widget.current)
  }, [resetKey])

  if (!siteKey) return null
  return <div ref={ref} className={`turnstile${className ? ` ${className}` : ''}`} />
}
