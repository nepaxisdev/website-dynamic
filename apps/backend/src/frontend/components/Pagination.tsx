import Link from 'next/link'
import { Button } from './Button'

type Props = { page: number; totalPages: number; hrefFor: (page: number) => string; textOnly?: boolean }

/** Page list with ellipses: 1 … 4 5 6 … 12 */
function pageList(page: number, total: number): (number | '…')[] {
  if (total <= 7) return Array.from({ length: total }, (_, i) => i + 1)
  const out: (number | '…')[] = [1]
  const start = Math.max(2, page - 1)
  const end = Math.min(total - 1, page + 1)
  if (start > 2) out.push('…')
  for (let i = start; i <= end; i++) out.push(i)
  if (end < total - 1) out.push('…')
  out.push(total)
  return out
}

export function Pagination({ page, totalPages, hrefFor, textOnly }: Props) {
  if (totalPages <= 1) return null
  const variant = textOnly ? 'secondary' : 'white'
  return (
    <nav className={`pagination${textOnly ? ' pagination--text' : ''}`} aria-label="Pagination">
      <div className="pagination__prev">
        {page > 1 ? (
          <Button href={hrefFor(page - 1)} variant={variant} icon="circle-arrow-right" iconPosition="start" rel="prev">
            Prev
          </Button>
        ) : (
          <Button variant={variant} icon="circle-arrow-right" iconPosition="start" disabled>
            Prev
          </Button>
        )}
      </div>
      <ol className="pagination__pages">
        {pageList(page, totalPages).map((p, i) =>
          p === '…' ? (
            <li key={`gap-${i}`} className="pagination__gap" aria-hidden>
              …
            </li>
          ) : (
            <li key={p}>
              <Link href={hrefFor(p)} className="pagination__page" aria-current={p === page ? 'page' : undefined}>
                {p}
              </Link>
            </li>
          ),
        )}
      </ol>
      {page < totalPages ? (
        <Button href={hrefFor(page + 1)} variant={variant} icon="circle-arrow-right" rel="next">
          Next
        </Button>
      ) : (
        <Button variant={variant} icon="circle-arrow-right" disabled>
          Next
        </Button>
      )}
    </nav>
  )
}
