import type { Access, Where } from 'payload'

/** Filter that matches published docs whose scheduled date has passed (or is unset). */
export const publishedWhere = (): Where => ({
  and: [
    { _status: { equals: 'published' } },
    {
      or: [
        { publishedAt: { less_than_equal: new Date().toISOString() } },
        { publishedAt: { exists: false } },
      ],
    },
  ],
})

/** Admins (JWT) see everything; API-key users only see published, due docs; anonymous sees nothing. */
export const publishedReadAccess: Access = ({ req: { user } }) => {
  if (!user) return false
  if ((user as { _strategy?: string })._strategy === 'local-jwt') return true
  return publishedWhere()
}

export const authenticated: Access = ({ req: { user } }) => Boolean(user)
