import { cache } from 'react'
import { getPayload, type Where } from 'payload'
import config from '@payload-config'
import { publishedWhere } from '@/access/published'
import type { Article, CaseStudy, Category, Service, SiteSetting, Tag } from '@/payload-types'

export const getClient = cache(() => getPayload({ config }))

/**
 * The Local API skips access control, so public queries apply the published filter themselves.
 * During `next build` without a database, queries fall back so the build still succeeds;
 * pages then fill in on the first revalidation.
 */
async function safe<T>(fn: () => Promise<T>, fallback: T): Promise<T> {
  try {
    return await fn()
  } catch (err) {
    if (process.env.NEXT_PHASE === 'phase-production-build') return fallback
    throw err
  }
}

export const getSiteSettings = cache(() =>
  safe<SiteSetting | null>(
    async () => (await getClient()).findGlobal({ slug: 'site-settings', depth: 1 }),
    null,
  ),
)

export const getCategories = cache(() =>
  safe<Category[]>(
    async () =>
      (await (await getClient()).find({ collection: 'categories', limit: 100, sort: 'name', depth: 0 })).docs,
    [],
  ),
)

export const getTags = cache(() =>
  safe<Tag[]>(
    async () => (await (await getClient()).find({ collection: 'tags', limit: 200, sort: 'createdAt', depth: 0 })).docs,
    [],
  ),
)

export type ArticleQuery = {
  page?: number
  limit?: number
  category?: string
  tags?: string[]
  q?: string
  sort?: 'latest' | 'oldest'
  excludeId?: number
}

export const ARTICLES_PER_PAGE = 9

export async function getArticles({
  page = 1,
  limit = ARTICLES_PER_PAGE,
  category,
  tags,
  q,
  sort = 'latest',
  excludeId,
}: ArticleQuery = {}) {
  return safe(
    async () => {
      const payload = await getClient()
      const and: Where[] = [publishedWhere()]
      if (category) {
        const cat = await payload.find({ collection: 'categories', where: { slug: { equals: category } }, limit: 1, depth: 0 })
        and.push({ category: { equals: cat.docs[0]?.id ?? -1 } })
      }
      if (tags?.length) {
        const found = await payload.find({ collection: 'tags', where: { slug: { in: tags } }, limit: tags.length, depth: 0 })
        and.push({ tags: { in: found.docs.length ? found.docs.map((t) => t.id) : [-1] } })
      }
      if (q) and.push({ or: [{ title: { like: q } }, { short_quote: { like: q } }] })
      if (excludeId) and.push({ id: { not_equals: excludeId } })
      return payload.find({
        collection: 'articles',
        where: { and },
        page,
        limit,
        sort: sort === 'oldest' ? 'publishedAt' : '-publishedAt',
        depth: 1,
        draft: false,
      })
    },
    { docs: [] as Article[], totalDocs: 0, totalPages: 0, page: 1, limit, hasNextPage: false, hasPrevPage: false, pagingCounter: 0, nextPage: null, prevPage: null },
  )
}

/** `draft` (preview mode) returns the latest draft, published or not. */
export const getArticle = cache((slug: string, draft = false) =>
  safe<Article | null>(async () => {
    const res = await (await getClient()).find({
      collection: 'articles',
      where: draft ? { slug: { equals: slug } } : { and: [publishedWhere(), { slug: { equals: slug } }] },
      limit: 1,
      depth: 2,
      draft,
    })
    return res.docs[0] ?? null
  }, null),
)

export const getServices = cache(() =>
  safe<Service[]>(
    async () => (await (await getClient()).find({ collection: 'services', limit: 50, sort: 'order', depth: 1 })).docs,
    [],
  ),
)

export const getService = cache((slug: string) =>
  safe<Service | null>(async () => {
    const res = await (await getClient()).find({ collection: 'services', where: { slug: { equals: slug } }, limit: 1, depth: 1 })
    return res.docs[0] ?? null
  }, null),
)

export async function getCaseStudies({ page = 1, limit = 8, service, sort = 'latest' }: { page?: number; limit?: number; service?: number; sort?: 'latest' | 'oldest' } = {}) {
  return safe(
    async () => {
      const and: Where[] = [publishedWhere()]
      if (service) and.push({ service: { equals: service } })
      return (await getClient()).find({
        collection: 'case-studies',
        where: { and },
        page,
        limit,
        sort: sort === 'oldest' ? 'publishedAt' : '-publishedAt',
        depth: 1,
        draft: false,
      })
    },
    { docs: [] as CaseStudy[], totalDocs: 0, totalPages: 0, page: 1, limit, hasNextPage: false, hasPrevPage: false, pagingCounter: 0, nextPage: null, prevPage: null },
  )
}

/** `draft` (preview mode) returns the latest draft, published or not. */
export const getCaseStudy = cache((slug: string, draft = false) =>
  safe<CaseStudy | null>(async () => {
    const res = await (await getClient()).find({
      collection: 'case-studies',
      where: draft ? { slug: { equals: slug } } : { and: [publishedWhere(), { slug: { equals: slug } }] },
      limit: 1,
      depth: 2,
      draft,
    })
    return res.docs[0] ?? null
  }, null),
)

/** Next case study by publish date, wrapping to the newest. */
export async function getNextCaseStudy(current: CaseStudy) {
  return safe<CaseStudy | null>(async () => {
    const payload = await getClient()
    const older = await payload.find({
      collection: 'case-studies',
      where: { and: [publishedWhere(), { publishedAt: { less_than: current.publishedAt ?? current.createdAt } }, { id: { not_equals: current.id } }] },
      sort: '-publishedAt',
      limit: 1,
      depth: 1,
      draft: false,
    })
    if (older.docs[0]) return older.docs[0]
    const newest = await payload.find({
      collection: 'case-studies',
      where: { and: [publishedWhere(), { id: { not_equals: current.id } }] },
      sort: '-publishedAt',
      limit: 1,
      depth: 1,
      draft: false,
    })
    return newest.docs[0] ?? null
  }, null)
}

export const getLegal = cache((slug: 'privacy-policy' | 'terms-of-service') =>
  safe(async () => (await getClient()).findGlobal({ slug, depth: 1, draft: false }), null),
)
