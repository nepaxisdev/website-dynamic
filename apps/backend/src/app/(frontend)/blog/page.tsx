import type { Metadata } from 'next'
import { Button } from '@/frontend/components/Button'
import { CtaSection } from '@/frontend/components/CtaSection'
import { Pagination } from '@/frontend/components/Pagination'
import { ChipOverflow } from '@/frontend/components/ChipOverflow'
import { Chip } from '@/frontend/components/Tag'
import { ArticleCard } from '@/frontend/components/cards/ArticleCard'
import { Select } from '@/frontend/components/forms/Select'
import { first, withParams } from '@/frontend/lib/format'
import { getArticles, getCategories, getTags } from '@/frontend/lib/payload'

export const metadata: Metadata = {
  title: 'Blog',
  description: 'Articles about business, tech and outsourcing to Nepal.',
  alternates: { canonical: '/blog' },
}

type SP = Record<string, string | string[] | undefined>

export default async function BlogPage({ searchParams }: { searchParams: Promise<SP> }) {
  const sp = await searchParams
  const category = first(sp.category) || ''
  const q = (first(sp.q) || '').slice(0, 100)
  const sort = first(sp.sort) === 'oldest' ? 'oldest' : 'latest'
  const page = Math.max(1, Number(first(sp.page)) || 1)
  const activeTags = (first(sp.tags) || '').split(',').filter(Boolean)

  const [categories, tags, result] = await Promise.all([
    getCategories(),
    getTags(),
    getArticles({ page, category: category || undefined, tags: activeTags, q: q || undefined, sort }),
  ])

  // Current filters, used to build links that change one thing at a time
  const base = { category, q, sort: sort === 'oldest' ? 'oldest' : undefined, tags: activeTags }
  const tagHref = (slug: string) => {
    const next = activeTags.includes(slug) ? activeTags.filter((t) => t !== slug) : [...activeTags, slug]
    return `/blog${withParams(base, { tags: next, page: null })}`
  }

  return (
    <>
      <section className="section blog-hero" data-theme="light">
        <div className="container blog-hero__inner">
          <div className="stack" style={{ gap: 16 }}>
            <h1 className="h-display blog-hero__title" data-reveal="split">
              Article Collection
            </h1>
            <form action="/blog" method="get" className="blog-hero__filters" role="search">
              <Select
                name="category"
                label="Category"
                placeholder="All Categories"
                defaultValue={category}
                options={categories.map((c) => ({ value: c.slug, label: c.name }))}
                autoSubmit
              />
              <label className="sr-only" htmlFor="blog-q">
                Search articles
              </label>
              <input id="blog-q" className="search-input" type="search" name="q" defaultValue={q} placeholder="Search by title or tag..." />
              {activeTags.length > 0 && <input type="hidden" name="tags" value={activeTags.join(',')} />}
              {sort === 'oldest' && <input type="hidden" name="sort" value="oldest" />}
              <Button type="submit" variant="primary">
                Search
              </Button>
            </form>
          </div>
          {tags.length > 0 && (
            <div className="blog-hero__tags">
              <p className="t-medium">Filter by your interests.</p>
              <ChipOverflow label="Filter by tag" lines={3}>
                <Chip href={`/blog${withParams(base, { tags: null, page: null })}`} active={!activeTags.length} removable={false}>
                  All
                </Chip>
                {tags.map((t) => (
                  <Chip key={t.id} href={tagHref(t.slug)} active={activeTags.includes(t.slug)}>
                    {t.name}
                  </Chip>
                ))}
              </ChipOverflow>
            </div>
          )}
        </div>
      </section>

      <section className="results" data-theme="light" aria-live="polite">
        <div className="container">
          <div className="toolbar">
            <span className="ui-pill">
              {result.totalDocs} {result.totalDocs === 1 ? 'Article' : 'Articles'} Found
            </span>
            <form action="/blog" method="get">
              {category && <input type="hidden" name="category" value={category} />}
              {q && <input type="hidden" name="q" value={q} />}
              {activeTags.length > 0 && <input type="hidden" name="tags" value={activeTags.join(',')} />}
              <Select
                name="sort"
                label="Sort articles"
                defaultValue={sort}
                options={[
                  { value: 'latest', label: 'Latest First' },
                  { value: 'oldest', label: 'Oldest First' },
                ]}
                autoSubmit
                style={{ minWidth: 145 }}
              />
              <noscript>
                <button type="submit">Sort</button>
              </noscript>
            </form>
          </div>

          {result.docs.length ? (
            <div className="grid grid--3" data-reveal="stagger">
              {result.docs.map((a) => (
                <ArticleCard key={a.id} article={a} headingLevel="h2" />
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <p className="t-title">No articles match these filters.</p>
              <Button href="/blog" variant="black">
                Clear filters
              </Button>
            </div>
          )}

          <Pagination page={result.page ?? 1} totalPages={result.totalPages} hrefFor={(p) => `/blog${withParams(base, { page: p > 1 ? String(p) : null })}`} />
        </div>
      </section>
      <CtaSection />
    </>
  )
}
