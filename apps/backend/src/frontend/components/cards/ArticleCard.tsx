import Link from 'next/link'
import type { Article, Category } from '@/payload-types'
import { asDoc } from '../../lib/media'
import { formatDate } from '../../lib/format'
import { Button } from '../Button'
import { MediaImg } from '../Img'
import { Tag } from '../Tag'

type Props = { article: Article; compact?: boolean; bordered?: boolean; headingLevel?: 'h2' | 'h3' }

export function ArticleCard({ article, compact, bordered, headingLevel: H = 'h3' }: Props) {
  const href = `/blog/${article.slug}`
  const category = asDoc<Category>(article.category)
  return (
    <article className={['article-card', compact && 'article-card--compact', bordered && 'article-card--bordered'].filter(Boolean).join(' ')}>
      <Link href={href} className="article-card__media" tabIndex={-1} aria-hidden>
        <MediaImg media={article.cover_image} sizes="(min-width: 1200px) 420px, (min-width: 768px) 50vw, 100vw" />
        <div className="article-card__tags tag-list">
          {category && <Tag variant="green">{category.name}</Tag>}
          <Tag variant="outline">{formatDate(article.publishedAt)}</Tag>
        </div>
      </Link>
      <div className="article-card__body">
        <div className="article-card__text">
          <H className="article-card__title t-title">
            <Link href={href}>{article.title}</Link>
          </H>
          {!compact && <p className="article-card__excerpt t-small">{article.short_quote}</p>}
        </div>
        {!compact && (
          <Button href={href} variant="black" icon="arrow-right-small" className="article-card__action" aria-label={`Read ${article.title}`}>
            Read
          </Button>
        )}
      </div>
    </article>
  )
}
