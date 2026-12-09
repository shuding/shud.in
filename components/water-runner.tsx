'use client'

import { useEffect } from 'react'

import { start, type UnderwaterController } from '@/lib/underwater/underwater.js'
import { setSubmerged, setWaterReady } from './underwater-state'

// Loaded lazily by <Water />, together with the library (~41 kB gzipped),
// only once the site is actually submerged.
export default function WaterRunner() {
  useEffect(() => {
    let ctrl: UnderwaterController | null = null
    let cancelled = false
    // Start a tick later, so an effect that is cleaned up right away (React
    // runs effects twice in development) never floods and drains the page.
    queueMicrotask(() => {
      if (cancelled) return
      try {
        ctrl = start({ plants: 1 })
        // The first frame is drawn on the next animation frame.
        requestAnimationFrame(() => {
          if (!cancelled) setWaterReady(true)
        })
      } catch (e) {
        // No WebGL2, or the context was refused: just stay dry.
        console.error(e)
        setSubmerged(false)
      }
    })
    return () => {
      cancelled = true
      ctrl?.stop()
      setWaterReady(false)
    }
  }, [])
  return null
}
