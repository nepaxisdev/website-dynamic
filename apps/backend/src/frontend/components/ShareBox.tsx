'use client'

import { useEffect, useState } from 'react'
import { Icon, type IconName } from './Icon'

type Props = {
  /** Absolute canonical URL of the page. Replaced on the client by the address the visitor is actually on. */
  url: string
  title: string
  /** Short summary added to the share text where the network supports it. */
  text?: string | null
  /** Cover image (absolute or root-relative), used by Pinterest. */
  image?: string | null
  heading?: string
  vertical?: boolean
  className?: string
}

type Share = { url: string; title: string; text: string; image: string }

const enc = encodeURIComponent

const targets: { icon: IconName; label: string; href: (s: Share) => string }[] = [
  {
    icon: 'share-pinterest',
    label: 'Pinterest',
    href: (s) => `https://pinterest.com/pin/create/button/?url=${enc(s.url)}&description=${enc(s.title)}${s.image ? `&media=${enc(s.image)}` : ''}`,
  },
  { icon: 'share-x', label: 'X', href: (s) => `https://x.com/intent/post?url=${enc(s.url)}&text=${enc(s.title)}` },
  { icon: 'share-facebook', label: 'Facebook', href: (s) => `https://www.facebook.com/sharer/sharer.php?u=${enc(s.url)}` },
  { icon: 'share-threads', label: 'Threads', href: (s) => `https://www.threads.net/intent/post?text=${enc(`${s.title}\n\n${s.url}`)}` },
  {
    icon: 'share-linkedin',
    label: 'LinkedIn',
    href: (s) => `https://www.linkedin.com/shareArticle?mini=true&url=${enc(s.url)}&title=${enc(s.title)}${s.text ? `&summary=${enc(s.text)}` : ''}`,
  },
]

function absolute(src: string | null | undefined, origin: string) {
  if (!src) return ''
  try {
    return new URL(src, origin).toString()
  } catch {
    return ''
  }
}

export function ShareBox({ url, title, text, image, heading = 'Share This Article', vertical, className }: Props) {
  const [copied, setCopied] = useState(false)
  const [pageUrl, setPageUrl] = useState(url)

  // The server only knows the configured site URL; use the real address (minus query/hash) once in the browser.
  useEffect(() => {
    setPageUrl(`${window.location.origin}${window.location.pathname}`)
  }, [])

  const origin = (() => {
    try {
      return new URL(pageUrl).origin
    } catch {
      return url
    }
  })()
  const share: Share = { url: pageUrl, title, text: text ?? '', image: absolute(image, origin) }

  return (
    <div className={['share', vertical && 'share--vertical', className].filter(Boolean).join(' ')}>
      {!vertical && <p className="share__head">{heading}</p>}
      <div className="share__row">
        {targets.map((s) => (
          <a key={s.label} className="share__btn" href={s.href(share)} target="_blank" rel="noopener noreferrer" aria-label={`Share on ${s.label}`}>
            <Icon name={s.icon} />
          </a>
        ))}
        <button
          type="button"
          className="share__btn"
          aria-label={copied ? 'Link copied' : 'Copy link'}
          data-copied={copied}
          onClick={async () => {
            await navigator.clipboard?.writeText(pageUrl)
            setCopied(true)
            setTimeout(() => setCopied(false), 2000)
          }}
        >
          <Icon name="share-link" />
        </button>
      </div>
    </div>
  )
}
