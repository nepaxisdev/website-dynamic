import type { Metadata } from 'next'
import { CtaSection } from '@/frontend/components/CtaSection'
import { Pagination } from '@/frontend/components/Pagination'
import { CaseCard } from '@/frontend/components/cards/CaseCard'
import { Select } from '@/frontend/components/forms/Select'
import { first, withParams } from '@/frontend/lib/format'
import { getCaseStudies } from '@/frontend/lib/payload'

export const metadata: Metadata = {
  title: 'Our Works',
  description: 'Case studies of software, apps and AI automations we have built for businesses in Dubai and beyond.',
  alternates: { canonical: '/case-studies' },
}

type SP = Record<string, string | string[] | undefined>

export default async function CaseStudiesPage({ searchParams }: { searchParams: Promise<SP> }) {
  const sp = await searchParams
  const sort = first(sp.sort) === 'oldest' ? 'oldest' : 'latest'
  const page = Math.max(1, Number(first(sp.page)) || 1)
  const result = await getCaseStudies({ page, limit: 10, sort })
  const base = { sort: sort === 'oldest' ? 'oldest' : undefined }

  return (
    <>
      <section className="section" data-theme="light">
        <div className="container">
          <div className="section__head">
            <h1 className="h-display" data-reveal="split">
              Our Works
            </h1>
          </div>
          <div className="toolbar">
            <span className="ui-pill ui-pill--grey">
              {result.totalDocs} {result.totalDocs === 1 ? 'Case Study' : 'Case Studies'} Found
            </span>
            <form action="/case-studies" method="get">
              <Select
                name="sort"
                label="Sort case studies"
                outline
                defaultValue={sort}
                options={[
                  { value: 'latest', label: 'Latest First' },
                  { value: 'oldest', label: 'Oldest First' },
                ]}
                autoSubmit
                style={{ minWidth: 145 }}
              />
            </form>
          </div>
          {result.docs.length ? (
            <div className="grid grid--2" style={{ rowGap: 20 }} data-reveal="stagger">
              {result.docs.map((c) => (
                <CaseCard key={c.id} study={c} headingLevel="h2" />
              ))}
            </div>
          ) : (
            <div className="empty-state" style={{ background: 'var(--clr-primary-200)' }}>
              <p className="t-title">Case studies are on their way.</p>
            </div>
          )}
          <Pagination page={result.page ?? 1} totalPages={result.totalPages} hrefFor={(p) => `/case-studies${withParams(base, { page: p > 1 ? String(p) : null })}`} />
        </div>
      </section>
      <CtaSection />
    </>
  )
}
