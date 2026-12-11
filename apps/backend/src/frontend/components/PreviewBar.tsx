'use client'

import { RefreshRouteOnSave } from '@payloadcms/live-preview-react'
import { usePathname, useRouter } from 'next/navigation'

/** Shown in preview mode: re-renders on every admin save and offers a way out. */
export function PreviewBar({ serverURL }: { serverURL: string }) {
  const router = useRouter()
  const pathname = usePathname()
  return (
    <>
      <RefreshRouteOnSave refresh={() => router.refresh()} serverURL={serverURL} />
      <div className="preview-bar" role="status">
        <span>Preview mode: showing drafts</span>
        <a href={`/next/exit-preview?path=${encodeURIComponent(pathname)}`}>Exit preview</a>
      </div>
    </>
  )
}
