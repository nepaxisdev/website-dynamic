'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useCallback, useEffect, useRef, useState } from 'react'
import { Button } from './Button'
import { Icon, type IconName } from './Icon'
import type { Office, SocialKey } from '../lib/site'

type Props = {
  links: readonly { href: string; label: string }[]
  whatsappUrl: string
  socials: Partial<Record<SocialKey, string>>
  generalEmail: string
  careerEmail: string
  supportEmail: string
  offices: Office[]
}

export type HeaderTheme = 'dark' | 'light'

/**
 * Design header bar with the v1 menu: a card revealed with a clip-path from the top-right.
 * The bar switches between dark and light to match the section under it (`data-theme` on sections).
 */
export function Header({ links, whatsappUrl, socials, generalEmail, careerEmail, supportEmail, offices }: Props) {
  const [open, setOpen] = useState(false)
  const [theme, setTheme] = useState<HeaderTheme>('dark')
  const pathname = usePathname()
  const cardRef = useRef<HTMLDivElement>(null)
  const btnRef = useRef<HTMLButtonElement>(null)

  const close = useCallback(() => setOpen(false), [])

  // Close on route change
  useEffect(() => close(), [pathname, close])

  // Esc closes; click outside the card closes
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && (close(), btnRef.current?.focus())
    const onClick = (e: MouseEvent) => {
      const t = e.target as Node
      if (!cardRef.current?.contains(t) && !btnRef.current?.contains(t)) close()
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('mousedown', onClick)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('mousedown', onClick)
    }
  }, [open, close])

  // Header theme follows the section under the bar
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>('[data-theme]')).filter((el) => !el.closest('.site-header'))
    if (!sections.length) return
    const update = () => {
      const probe = 80 // just below the bar
      const current = sections.find((s) => {
        const r = s.getBoundingClientRect()
        return r.top <= probe && r.bottom > probe
      })
      setTheme((current?.dataset.theme as HeaderTheme) ?? 'light')
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [pathname])

  return (
    <header className={`site-header${open ? ' is-open' : ''}`} data-theme={theme}>
      <div className="container site-header__bar">
        <Link href="/" className="site-header__logo" aria-label="Nepaxis home">
          <Icon name="logo-icon" />
        </Link>
        <div className="site-header__actions">
          <Button href={whatsappUrl} variant="primary" icon="whatsapp" aria-label="Chat on WhatsApp" className="site-header__wa">
            <span className="site-header__wa-label">Chat on WhatsApp</span>
          </Button>
          <button
            ref={btnRef}
            type="button"
            className="ui-btn menu-btn"
            aria-expanded={open}
            aria-controls="site-menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span>{open ? 'Close' : 'Menu'}</span>
            <Icon name={open ? 'close-small' : 'menu'} className="ui-btn__icon" />
          </button>
        </div>
      </div>

      <div className="site-nav__modal" aria-hidden={!open}>
        <div className="site-nav__card" id="site-menu" ref={cardRef} inert={!open}>
          <nav aria-label="Main">
            <ul className="site-nav__list">
              {links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="site-nav__link" aria-current={pathname === l.href ? 'page' : undefined} onClick={close}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div>
            <div className="site-nav__socials">
              {(Object.entries(socials) as [SocialKey, string][]).map(([k, href]) => (
                <a key={k} href={href} target="_blank" rel="noopener noreferrer" aria-label={`Nepaxis on ${k}`}>
                  <Icon name={`social-${k}` as IconName} />
                </a>
              ))}
            </div>
            <div className="site-nav__info">
              <div>
                <h3>Business</h3>
                <p>
                  <a href={`mailto:${generalEmail}`}>{generalEmail}</a>
                </p>
                {offices.slice(0, 1).map((o) => (
                  <p key={o.name}>
                    {o.phone && <a href={`tel:${o.phone.replace(/\s/g, '')}`}>{o.phone}</a>}
                    <br />
                    {o.address?.split('\n').join(', ')}
                  </p>
                ))}
              </div>
              <div>
                <h3>Careers</h3>
                <p>
                  Join us · <a href={`mailto:${careerEmail}`}>{careerEmail}</a>
                </p>
                <h3 style={{ marginTop: '1rem' }}>Help &amp; Support</h3>
                <p>
                  Do you have a request query? · <a href={`mailto:${supportEmail}`}>{supportEmail}</a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
