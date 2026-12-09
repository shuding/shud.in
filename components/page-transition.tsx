'use client'

import { usePathname } from 'next/navigation'
// @ts-expect-error types are not available yet?
import { ViewTransition } from 'react'

// Keyed by pathname, so a navigation exits the old page and enters the new one
// as two separate groups. With one shared name the browser morphs a single
// group from the old page's box to the new one's, and as navigation scrolls to
// the top that slides the old page by the scroll distance. Chromium only
// snapshots the visible part, so the slide is hidden there. Safari snapshots
// the whole page and shows it. `default='none'` keeps in-page updates, like
// signing the guestbook, from animating.
export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()

  return (
    <ViewTransition
      key={pathname}
      enter='page-in'
      exit='page-out'
      default='none'
    >
      {children}
    </ViewTransition>
  )
}
