// Types for the vendored build of Vinculum (vinculum.js, built in
// ~/Documents/git/vinculum with `node build.mjs`). Only what the site uses.

export interface MountOptions {
  // Show only this level. Without it, the whole game.
  level?: string
  // The font for everything, and its capital height per em.
  font?: string
  cap?: number
}

export interface Mounted {
  destroy(): void
}

export function mount(element: HTMLElement, options?: MountOptions): Mounted
