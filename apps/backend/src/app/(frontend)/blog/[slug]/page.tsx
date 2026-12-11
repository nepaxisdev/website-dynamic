import { draftMode } from 'next/headers'
import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import type { Category, Tag as TagDoc } from '@/payload-types'
import { CtaSection } from '@/frontend/components/CtaSection'
import { Icon } from '@/frontend/components/Icon'
import { MediaImg } from '@/frontend/components/Img'
import { RichText } from '@/frontend/components/RichText'
import { ShareBox } from '@/frontend/components/ShareBox'
import { StickyRail } from '@/frontend/components/StickyRail'
import { Tag } from '@/frontend/components/Tag'
import { ArticleCard } from '@/frontend/components/cards/ArticleCard'
import { NewsletterForm } from '@/frontend/components/forms/NewsletterForm'
import Link from 'next/link'
import { asDoc, mediaSources } from '@/frontend/lib/media'
import { formatDate, siteUrl } from '@/frontend/lib/format'
import { getArticle, getArticles } from '@/frontend/lib/payload'
import { socialMeta } from '@/frontend/lib/seo'

type Props = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  const { docs } = await getArticles({ limit: 50 })
  return docs.map((a) => ({ slug: a.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const a = await getArticle(slug)
  if (!a) return {}
  const img = mediaSources(a.meta?.image ?? a.cover_image)
  const title = a.meta?.title || a.title
  const description = a.meta?.description || a.short_quote
  return {
    title,
    description,
    keywords: a.meta?.keywords || undefined,
    robots: a.meta?.prevent_indexing ? { index: false } : undefined,
    alternates: { canonical: `/blog/${slug}` },
    ...socialMeta({ title, description, path: `/blog/${slug}`, image: img?.src, type: 'article', publishedTime: a.publishedAt }),
  }
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params
  const { isEnabled: preview } = await draftMode()
  const article = await getArticle(slug, preview)
  if (!article) notFound()

  const category = asDoc<Category>(article.category)
  const tags = (article.tags ?? []).map((t) => asDoc<TagDoc>(t)).filter(Boolean) as TagDoc[]
  const url = `${siteUrl()}/blog/${article.slug}`
  const share = { url, title: article.title, text: article.short_quote, image: mediaSources(article.cover_image)?.src }
  const { docs: more } = await getArticles({ limit: 6, excludeId: article.id })
  const [newest, moreToRead, alsoRead] = [more.slice(0, 2), more.slice(2, 4), more.slice(4, 6).length ? more.slice(4, 6) : more.slice(0, 2)]

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: article.title,
    description: article.short_quote,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    image: mediaSources(article.cover_image)?.src,
    mainEntityOfPage: url,
    publisher: { '@type': 'Organization', name: 'Nepaxis' },
  }

  return (
    <article>
      <section className="section article-hero" data-theme="light">
        <div className="container article-hero__inner">
          <div className="article-hero__copy">
            <div className="tag-list">
              {category && (
                <Tag variant="green-plain" href={`/blog?category=${category.slug}`}>
                  {category.name}
                </Tag>
              )}
              <Tag variant="outline">
                <time dateTime={article.publishedAt ?? undefined}>{formatDate(article.publishedAt)}</time>
              </Tag>
            </div>
            <h1 className="t-title-xl" data-reveal="split">
              {article.title}
            </h1>
            <p className="article-hero__sub">{article.short_quote}</p>
            <ShareBox {...share} />
          </div>
          <div className="article-hero__media">
            <MediaImg media={article.cover_image} priority sizes="(min-width: 1024px) 654px, 100vw" />
          </div>
        </div>
      </section>

      <section className="article-body" data-theme="light">
        <div className="container article-body__grid">
          <div className="article-body__rail">
            <StickyRail>
              <ShareBox {...share} vertical />
            </StickyRail>
          </div>
          <div className="article-body__content">
            <RichText data={article.text} />
            {tags.length > 0 && (
              <div className="tag-list" style={{ marginTop: 48 }}>
                {tags.map((t) => (
                  <Tag key={t.id} href={`/blog?tags=${t.slug}`}>
                    {t.name}
                  </Tag>
                ))}
              </div>
            )}
          </div>
          <aside className="article-body__aside">
            <div className="newsletter-card">
              <p className="newsletter-card__title">Join the Newsletter</p>
              <p className="newsletter-card__text">Articles about business, tech and outsourcing to Nepal. All in your inbox.</p>
              <NewsletterForm variant="card" />
            </div>
            {newest.length > 0 && (
              <div className="aside-list">
                <h2 className="aside-list__title">New articles to read</h2>
                {newest.map((a) => (
                  <ArticleCard key={a.id} article={a} bordered />
                ))}
              </div>
            )}
            {moreToRead.length > 0 && (
              <div className="aside-list">
                <h2 className="aside-list__title">More to Read</h2>
                {moreToRead.map((a) => (
                  <ArticleCard key={a.id} article={a} bordered />
                ))}
              </div>
            )}
          </aside>
        </div>
      </section>

      <section className="section article-end" data-theme="light">
        <div className="container article-end__inner">
          <div className="article-end__left">
            <p className="t-title-xl">Thank you for reading this article.</p>
            <ShareBox {...share} />
            <Link href="/blog" className="back-link">
              <Icon name="back" />
              Back to Blog
            </Link>
          </div>
          {alsoRead.length > 0 && (
            <div className="stack" style={{ gap: 24 }}>
              <h2 className="t-title">Also read</h2>
              <div className="grid grid--2">
                {alsoRead.map((a) => (
                  <ArticleCard key={a.id} article={a} bordered />
                ))}
              </div>
            </div>
          )}
        </div>
      </section>
      <CtaSection />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
    </article>
  )
}
