import { useSyncExternalStore } from 'react'

// Visiting the "Water" post submerges the site. It then stays under water
// as you navigate to other pages, until you resurface in the post or load a
// page fresh: the state only lives in memory, so a hard reload is dry.
//
// null: undecided (the post will turn it on), true: on, false: resurfaced
// (the post won't flood it again in this session).

let state: boolean | null = null
const listeners = new Set<() => void>()

export function getSubmerged() {
  return state
}

export function setSubmerged(value: boolean) {
  state = value
  listeners.forEach((l) => l())
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  return () => {
    listeners.delete(listener)
  }
}

export function useSubmerged() {
  return useSyncExternalStore(
    subscribe,
    () => state === true,
    () => false,
  )
}
