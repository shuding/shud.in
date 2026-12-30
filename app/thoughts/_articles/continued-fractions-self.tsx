'use client'

import { useCallback, useEffect, useRef, useState } from 'react'

import { BlockSideTitle } from '@/components/block-sidetitle'

// The slot has the same proportions as the box, so shrinking the whole box by
// `K` towards one point lands it in its own slot.
const W = 320
const H = 220
const K = 0.5
const SLOT_X = 144

// 1 + 1/slot has the slot below the bar, and 1 + slot/2 has it above. `line` is
// the baseline of the 1 and the plus, and `other` of the number across the bar.
const KINDS = {
  over: { slot: 98, bar: 80, line: 97, other: 62, number: '1' },
  half: { slot: 12, bar: 140, line: 157, other: 195, number: '2' },
}
type Kind = keyof typeof KINDS

// Where the box is after sinking `depth` layers. In-between depths are on the
// same path, so a copy glides from the outside into the slot.
const sink = (kind: Kind, depth: number) => {
  const k = K ** depth
  const toward = (slot: number) => (slot / (1 - K)) * (1 - k)
  return `translate(${toward(SLOT_X)} ${toward(KINDS[kind].slot)}) scale(${k})`
}

// Each copy takes everything inside along, so the layers double every time.
const LAYERS = [1, 2, 4, 8]
// Below this depth, outlines run together.
const DEEPEST = 5.5
const WAIT = 900
const FLY = 1100
const REST = 500

const ease = (t: number) =>
  t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2

function Layer({ kind, dashed }: { kind: Kind; dashed?: boolean }) {
  const { bar, line, other, number } = KINDS[kind]
  return (
    <>
      <rect
        width={W}
        height={H}
        fill='#fdfdfd'
        stroke='currentColor'
        strokeDasharray={dashed ? '5 4' : undefined}
        vectorEffect='non-scaling-stroke'
      />
      <g
        fill='currentColor'
        textAnchor='middle'
        fontSize={54}
        style={{ fontFamily: 'KaTeX_Main, serif', fontStyle: 'normal' }}
        letterSpacing={0}
      >
        <text x={42} y={line}>
          1
        </text>
        <text x={97} y={line}>
          +
        </text>
        <text x={SLOT_X + (W * K) / 2} y={other}>
          {number}
        </text>
      </g>
      <line
        x1={SLOT_X - 8}
        x2={SLOT_X + W * K + 6}
        y1={bar}
        y2={bar}
        stroke='currentColor'
        strokeWidth={2.5}
      />
    </>
  )
}

// `count` layers, one inside the other, ending in an empty slot. `depth` is how
// deep the box itself has sunk.
function Box({
  kind,
  count,
  depth = 0,
  dashed,
}: {
  kind: Kind
  count: number
  depth?: number
  dashed?: boolean
}) {
  const visible = (layer: number) => layer + depth <= DEEPEST
  return (
    <>
      {Array.from({ length: count }, (_, i) =>
        visible(i) ? (
          <g key={i} transform={sink(kind, i)}>
            <Layer kind={kind} dashed={dashed && i === 0} />
          </g>
        ) : null,
      )}
      <g transform={sink(kind, count)} visibility={visible(count) ? 'visible' : 'hidden'}>
        <rect
          width={W}
          height={H}
          className='fill-rurikon-50'
          stroke='currentColor'
          strokeDasharray='5 4'
          vectorEffect='non-scaling-stroke'
        />
        <text
          x={W / 2}
          y={H / 2}
          textAnchor='middle'
          dominantBaseline='central'
          fontSize={96}
          fill='currentColor'
          style={{ fontFamily: 'KaTeX_Main, serif', fontStyle: 'normal' }}
        >
          ?
        </text>
      </g>
    </>
  )
}

// The box from the level above, copying itself into its own slot.
export function SelfReference({
  kind = 'over',
  children,
}: {
  kind?: Kind
  children: React.ReactNode
}) {
  const ref = useRef<HTMLButtonElement>(null)
  const frame = useRef(0)
  // `flight` is how far the current copy has come, from 0 to 1.
  const [{ step, flight }, setState] = useState<{
    step: number
    flight: number | null
  }>({ step: 0, flight: null })

  const play = useCallback(() => {
    cancelAnimationFrame(frame.current)
    const start = performance.now()
    const tick = (now: number) => {
      const time = Math.max(0, now - start - WAIT)
      const step = Math.floor(time / (FLY + REST))
      if (step >= LAYERS.length - 1) {
        setState({ step: LAYERS.length - 1, flight: null })
        return
      }
      const flight = (time - step * (FLY + REST)) / FLY
      setState(
        flight >= 1
          ? { step: step + 1, flight: null }
          : { step, flight: time > 0 ? flight : null },
      )
      frame.current = requestAnimationFrame(tick)
    }
    frame.current = requestAnimationFrame(tick)
  }, [])

  // Plays once, when it's first in view.
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setState({ step: LAYERS.length - 1, flight: null })
      return
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        observer.disconnect()
        play()
      },
      { threshold: 0.8 },
    )
    observer.observe(ref.current!)
    return () => {
      observer.disconnect()
      cancelAnimationFrame(frame.current)
    }
  }, [play])

  const count = LAYERS[step]
  const depth = flight === null ? 0 : count * ease(flight)
  return (
    <BlockSideTitle title={children}>
      <button
        ref={ref}
        type='button'
        onClick={play}
        aria-label={`A box that reads 1 plus ${kind === 'half' ? 'an empty slot over 2' : '1 over an empty slot'}. A copy of the whole box shrinks into the slot, again and again. Play it again.`}
        className='flex w-full justify-center border border-rurikon-border bg-[#fdfdfd] px-5 py-8 text-rurikon-600 cursor-pointer'
      >
        <svg
          viewBox={`-1 -1 ${W + 2} ${H + 2}`}
          className='block w-full max-w-[400px]'
          aria-hidden
        >
          <Box kind={kind} count={count} />
          {flight !== null ? (
            <g transform={sink(kind, depth)}>
              <Box kind={kind} count={count} depth={depth} dashed />
            </g>
          ) : null}
        </svg>
      </button>
    </BlockSideTitle>
  )
}
