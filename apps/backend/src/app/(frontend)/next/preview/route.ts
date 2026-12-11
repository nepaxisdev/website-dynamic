import { draftMode } from 'next/headers'
import { redirect } from 'next/navigation'
import { getClient } from '@/frontend/lib/payload'

/**
 * Turns on preview (draft) mode for a signed-in admin, then opens the page.
 * Used by the admin's Live Preview and Preview buttons.
 */
export async function GET(req: Request) {
  const url = new URL(req.url)
  const path = url.searchParams.get('path') || '/'
  if (!path.startsWith('/') || path.startsWith('//')) return new Response('Invalid path', { status: 400 })

  const payload = await getClient()
  const { user } = await payload.auth({ headers: req.headers })
  if (!user) return new Response('Sign in to the admin to preview drafts', { status: 403 })

  ;(await draftMode()).enable()
  redirect(path)
}
