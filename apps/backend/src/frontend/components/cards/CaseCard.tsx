import Link from 'next/link'
import type { CaseStudy } from '@/payload-types'
import { MediaImg } from '../Img'
import { Tag } from '../Tag'

export function CaseCard({ study, headingLevel: H = 'h3', sizes = '(min-width: 768px) 50vw, 100vw' }: { study: CaseStudy; headingLevel?: 'h2' | 'h3'; sizes?: string }) {
  const href = `/case-studies/${study.slug}`
  return (
    <article className="case-card">
      <Link href={href} className="case-card__media" tabIndex={-1} aria-hidden>
        <MediaImg media={study.cover_image} sizes={sizes} />
        <Tag variant="green" className="case-card__tag">
          Case Study #{study.caseNumber}
        </Tag>
      </Link>
      <H className="case-card__title t-title">
        <Link href={href}>{study.title}</Link>
      </H>
    </article>
  )
}
