'use client'

import { usePathname } from 'next/navigation'
// @ts-expect-error types are not available yet?
import { useLayoutEffect, useRef, ViewTransition } from 'react'

// Back and forward restore their own scroll position: leave those alone.
let traversedTo: string | null = null
if (typeof window !== 'undefined') {
  addEventListener('popstate', () => {
    traversedTo = location.pathname
  })
}

// Keyed by pathname, so a navigation exits the old page and enters the new one
// as two separate groups. With one shared name the browser morphs a single
// group from the old page's box to the new one's, and as navigation scrolls to
// the top that slides the old page by the scroll distance. Chromium only
// snapshots the visible part, so the slide is hidden there. Safari snapshots
// the whole page and shows it. `default='none'` keeps in-page updates, like
// signing the guestbook, from animating.
export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const first = useRef(true)

  // A navigation always lands at the very top. Next only scrolls up when the
  // new page's top is out of view, so arriving from deep in a long post at a
  // page barely taller than the window (/thoughts on a 13" laptop) leaves the
  // old scroll clamped to a few pixels from the top. Safari then draws the
  // entering page offset by that leftover during the transition and snaps it
  // back at the end. This runs in the transition's update, before the new
  // snapshot is taken.
  useLayoutEffect(() => {
    if (first.current) {
      first.current = false
      return
    }
    if (traversedTo === pathname) {
      traversedTo = null
      return
    }
    if (!location.hash && scrollY !== 0) {
      scrollTo({ left: scrollX, top: 0, behavior: 'instant' })
    }
  }, [pathname])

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
