'use client'

import { useState } from 'react'
import { Icon, type IconName } from './Icon'

type Props = { url: string; title: string; heading?: string; vertical?: boolean; className?: string }

const targets: { icon: IconName; label: string; href: (u: string, t: string) => string }[] = [
  { icon: 'share-pinterest', label: 'Pinterest', href: (u, t) => `https://pinterest.com/pin/create/button/?url=${u}&description=${t}` },
  { icon: 'share-x', label: 'X', href: (u, t) => `https://x.com/intent/post?url=${u}&text=${t}` },
  { icon: 'share-facebook', label: 'Facebook', href: (u) => `https://www.facebook.com/sharer/sharer.php?u=${u}` },
  { icon: 'share-threads', label: 'Threads', href: (u, t) => `https://www.threads.net/intent/post?text=${t}%20${u}` },
  { icon: 'share-linkedin', label: 'LinkedIn', href: (u) => `https://www.linkedin.com/sharing/share-offsite/?url=${u}` },
]

export function ShareBox({ url, title, heading = 'Share This Article', vertical, className }: Props) {
  const [copied, setCopied] = useState(false)
  const u = encodeURIComponent(url)
  const t = encodeURIComponent(title)

  return (
    <div className={['share', vertical && 'share--vertical', className].filter(Boolean).join(' ')}>
      {!vertical && <p className="share__head">{heading}</p>}
      <div className="share__row">
        {targets.map((s) => (
          <a key={s.label} className="share__btn" href={s.href(u, t)} target="_blank" rel="noopener noreferrer" aria-label={`Share on ${s.label}`}>
            <Icon name={s.icon} />
          </a>
        ))}
        <button
          type="button"
          className="share__btn"
          aria-label={copied ? 'Link copied' : 'Copy link'}
          data-copied={copied}
          onClick={async () => {
            await navigator.clipboard?.writeText(url)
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
