// Types for the vendored build of `underwater` (underwater.js, built from the
// library's `dist/underwater.min.js`). Only what the site uses.

export interface WaterParams {
  depth: number
  caustics: number
  waves: number
  refraction: number
  speed: number
  particles: number
  glints: number
  rippleSpeed: number
  ripples: number
  dispersion: number
  bloom: number
}

export interface UnderwaterOptions extends Partial<WaterParams> {
  mode?: 'auto' | 'capture' | 'overlay'
  fish?: number
  bubbles?: number
  plants?: number
  interactive?: boolean
  maxDpr?: number
}

export interface UnderwaterController {
  readonly mode: 'capture' | 'overlay'
  set(options: Partial<WaterParams>): void
  splash(x: number, y: number, strength?: number): void
  stop(): void
}

export declare const defaults: WaterParams
export declare function isCaptureSupported(): boolean
export declare function isRunning(): boolean
export declare function stop(): void
export declare function start(options?: UnderwaterOptions): UnderwaterController
