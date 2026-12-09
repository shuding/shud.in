'use client'

import dynamic from 'next/dynamic'
import { Suspense, useEffect, useState } from 'react'

import {
  getSubmerged,
  setSubmerged,
  useSubmerged,
  useWaterLoading,
} from './underwater-state'

// The runner and the library are only downloaded once the site is
// actually submerged.
const WaterRunner = dynamic(() => import('./water-runner'), { ssr: false })

// Whether this browser can draw HTML into a canvas (the library's
// `isCaptureSupported`, inlined so the post doesn't download it to ask).
function supportsCapture() {
  const c = document.createElement('canvas') as any
  return (
    'onpaint' in c &&
    typeof c.requestPaint === 'function' &&
    typeof c.updateElementGeometry === 'function' &&
    typeof (globalThis as any).WebGL2RenderingContext?.prototype
      ?.texElementSubImage2D === 'function'
  )
}

// Typing into a field shouldn't toggle the water.
function isTyping(target: EventTarget | null) {
  const el = target as HTMLElement | null
  if (!el || !el.tagName) return false
  return (
    el.isContentEditable ||
    el.tagName === 'TEXTAREA' ||
    el.tagName === 'SELECT' ||
    (el.tagName === 'INPUT' &&
      !/^(button|checkbox|radio|range|color|file|image|reset|submit)$/i.test(
        (el as HTMLInputElement).type,
      ))
  )
}

/**
 * Mounted once in the root layout: runs the water while the site is
 * submerged, and toggles it with W from any page.
 */
export function Water() {
  const on = useSubmerged()
  const loading = useWaterLoading()

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'w' && e.key !== 'W') return
      if (e.repeat || e.metaKey || e.ctrlKey || e.altKey || e.defaultPrevented) return
      if (isTyping(e.target)) return
      setSubmerged(getSubmerged() !== true)
    }
    addEventListener('keydown', onKey)
    return () => removeEventListener('keydown', onKey)
  }, [])

  // Its own (empty) Suspense boundary: while the chunk downloads, the lazy
  // runner suspends, and without one React would fall back to a boundary
  // further up and blank the whole page for a few frames.
  return (
    <>
      {on ? (
        <Suspense fallback={null}>
          <WaterRunner />
        </Suspense>
      ) : null}
      {/* Until the first frame. It fades in after a beat (see globals.css),
          so a quick start shows nothing. */}
      {loading ? (
        <p
          role='status'
          className='water-hint fixed bottom-6 right-6 sm:bottom-10 sm:right-10 md:bottom-14 md:right-14 z-50 pointer-events-none select-none font-serif text-sm text-rurikon-400'
        >
          Submerging…
        </p>
      ) : null}
    </>
  )
}

/** In the post: floods the site (unless you prefer reduced motion), and offers the switch. */
export function SubmergeToggle() {
  const on = useSubmerged()
  const [mode, setMode] = useState<'capture' | 'overlay' | null>(null)

  useEffect(() => {
    if (getSubmerged() === null && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setSubmerged(true)
    }
    setMode(supportsCapture() ? 'capture' : 'overlay')
  }, [])

  return (
    <div className='mt-7 rounded-md px-4 py-3 shadow-[0_0_0_1px_var(--color-rurikon-border)] text-rurikon-400'>
      <p>
        {on
          ? 'This site is under water now, and it stays that way as you browse. '
          : 'The site is dry. '}
        <button
          type='button'
          onClick={() => setSubmerged(!on)}
          className='font-semibold text-rurikon-600 underline decoration-rurikon-200 underline-offset-[2.5px] hover:decoration-rurikon-500 transition-colors'
        >
          {on ? 'Resurface' : 'Submerge it'}
        </button>
        <span className='text-xs'>
          {' '}
          (or press <kbd>W</kbd> anywhere)
        </span>
      </p>
      {mode === 'overlay' ? (
        <p className='mt-2 text-xs'>
          Your browser can’t draw HTML into a canvas yet, so the water is
          drawn over the page instead of bending it. Try a Chromium build
          with HTML-in-Canvas to see the text refracted.
        </p>
      ) : null}
    </div>
  )
}

/** A real input for the post, to show the page still works under water. */
export function WaterInput() {
  return (
    <textarea
      rows={3}
      placeholder='Type something…'
      aria-label='Try typing under water'
      spellCheck={false}
      className='mt-7 block w-full resize-y rounded-md bg-white/60 px-4 py-3 text-rurikon-600 placeholder:text-rurikon-200 shadow-[0_0_0_1px_var(--color-rurikon-border)] outline-none focus:shadow-[0_0_0_1px_var(--color-rurikon-300)] transition-shadow'
    />
  )
}
