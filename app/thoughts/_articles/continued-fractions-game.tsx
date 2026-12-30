'use client'

import cn from 'clsx'
import { useEffect, useRef, useState } from 'react'

import { BlockSideTitle } from '@/components/block-sidetitle'

// Board sizes in cells. A level's height follows from its width, so nothing
// shifts when the game loads.
const BOARDS = {
  Inside: [5, 3],
  'Line up': [6, 3],
  Reversed: [4, 4],
  Full: [4, 4],
  Itself: [5, 3],
  Root: [5, 4],
  'At a distance': [4, 5],
  'Two rooms': [7, 3],
  Smuggler: [7, 3],
  Disguise: [7, 4],
  Squeeze: [8, 4],
  'Hair over': [7, 4],
  'Hair under': [7, 4],
  'Both sides': [7, 8],
  Halfway: [4, 4],
  Forever: [4, 4],
  'Same side': [8, 4],
}

// The most a board can be tall, so that a whole level fits on a laptop screen.
const TALLEST = 480

// The sum and the buttons below the board, plus the space around it.
const CHROME = 112 + 49 + 32

// Mounts the game when it's about to scroll into view. It draws in a shadow
// root, so its styles and the site's stay apart.
function Vinculum({
  level,
  className,
  style,
}: {
  level?: string
  className?: string
  style?: React.CSSProperties
}) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const element = ref.current!
    let game: { destroy(): void } | undefined
    let left = false

    const observer = new IntersectionObserver(
      async ([entry]) => {
        if (!entry.isIntersecting) return
        observer.disconnect()
        const { mount } = await import('@/lib/vinculum/vinculum')
        if (!left) game = mount(element, { level, font: 'var(--font-mono)', cap: 0.735 })
      },
      { rootMargin: '800px' },
    )
    observer.observe(element)

    return () => {
      left = true
      observer.disconnect()
      game?.destroy()
    }
  }, [level])

  return <div ref={ref} className={cn('block bg-black', className)} style={style} />
}

// One level, playable on its own.
export function Level({
  name,
  children,
}: {
  name: keyof typeof BOARDS
  children: React.ReactNode
}) {
  const [columns, rows] = BOARDS[name]
  return (
    <BlockSideTitle title={children}>
      <span className='block [container-type:inline-size]'>
        <Vinculum
          level={name}
          style={{
            height: `calc(min(84px, ${TALLEST / rows}px, (100cqw - 24px) / ${columns}) * ${rows} + ${CHROME}px)`,
          }}
        />
      </span>
    </BlockSideTitle>
  )
}

// The whole game. It sits in a dialog that is always visible: in the text at
// first, and over the whole page as a modal. It's the same game in both, so
// going full screen keeps your moves.
export function Game() {
  const ref = useRef<HTMLDialogElement>(null)
  const [full, setFull] = useState(false)

  useEffect(() => {
    if (!full) return
    const dialog = ref.current!
    const root = document.documentElement
    const { overflow } = root.style
    dialog.showModal()
    root.style.overflow = 'hidden'
    return () => {
      dialog.close()
      root.style.overflow = overflow
    }
  }, [full])

  return (
    <BlockSideTitle
      title={
        <button
          type='button'
          className='cursor-pointer underline underline-offset-2 decoration-rurikon-300 hover:text-rurikon-600'
          onClick={() => setFull(true)}
        >
          Play full screen
        </button>
      }
    >
      {/* Keeps its place in the text while the game is full screen. */}
      <span className='block h-[min(720px,85svh)] min-h-[560px]'>
        <dialog
          ref={ref}
          aria-label='Vinculum'
          className={cn(
            'm-0 p-0 border-0 max-w-none max-h-none bg-black flex flex-col',
            full ? 'fixed inset-0 w-full h-dvh' : 'static w-full h-full',
          )}
          onCancel={(e) => {
            // Escape. React closes it, so the two can't disagree.
            e.preventDefault()
            setFull(false)
          }}
          onClose={() => setFull(false)}
        >
          {full ? (
            <span className='flex justify-end shrink-0'>
              <button
                type='button'
                className='h-12 px-4 font-mono text-sm not-italic text-white cursor-pointer hover:bg-white/10 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#52a8ff]'
                onClick={() => setFull(false)}
              >
                exit <span className='text-white/60 [@media(pointer:coarse)]:hidden'>esc</span>
              </button>
            </span>
          ) : null}
          <Vinculum className='flex-1 min-h-0' />
        </dialog>
      </span>
    </BlockSideTitle>
  )
}
