import { notFound } from 'next/navigation'
import { getLegal } from '../lib/payload'
import { formatDate } from '../lib/format'
import { RichText } from './RichText'

/** Privacy policy / terms page, rendered from its Payload global. */
export async function LegalPage({ slug, title }: { slug: 'privacy-policy' | 'terms-of-service'; title: string }) {
  const doc = await getLegal(slug)
  if (!doc?.content) notFound()
  return (
    <section className="section" data-theme="light">
      <div className="container legal__inner">
        <h1 className="h-display">{title}</h1>
        {doc.updatedAt && <p className="t-small legal__meta">Last updated {formatDate(doc.updatedAt)}</p>}
        <RichText data={doc.content} className="legal__body" />
      </div>
    </section>
  )
}
