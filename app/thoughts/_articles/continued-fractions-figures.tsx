// φ, √2 and e, written out as continued fractions.

import cn from 'clsx'

const ROMAN = { fontFamily: 'KaTeX_Main, serif', fontStyle: 'normal' }
const ITALIC = { fontFamily: 'KaTeX_Math, serif', fontStyle: 'italic' }

// Each layer is set a little smaller than the one around it, so there's room
// for enough of them to see the pattern.
const SHRINK = 0.9

// The numbers that make the pattern are dark, and the 1s on top are light.
function Layers({ terms }: { terms: number[] }) {
  if (terms.length === 0) return <span>⋱</span>
  return (
    <span className='inline-flex items-start'>
      {/* Pushed down so that the number and the plus sit level with the bar. */}
      <span className='pt-[0.62em] pr-[0.22em] whitespace-pre'>
        <span className='text-rurikon-800'>{terms[0]}</span> +
      </span>
      <span className='inline-flex flex-col items-center'>
        <span className='leading-[1.2]'>1</span>
        <span
          className='flex justify-center self-stretch border-t border-current pl-[0.15em] pt-[0.2em]'
          style={{ fontSize: `${SHRINK}em` }}
        >
          <Layers terms={terms.slice(1)} />
        </span>
      </span>
    </span>
  )
}

function Expanded({
  name,
  label,
  terms,
  large,
}: {
  name: string
  label: string
  terms: number[]
  large?: boolean
}) {
  return (
    <span
      role='img'
      aria-label={label}
      className={cn(
        'flex items-start justify-center text-[19px] leading-none text-rurikon-300',
        large && 'sm:text-[25px]',
      )}
      style={ROMAN}
    >
      <span className='pt-[0.62em] pr-[0.3em] whitespace-pre'>
        <span
          className='text-rurikon-800'
          style={name === '√2' ? ROMAN : ITALIC}
        >
          {name}
        </span>{' '}
        =
      </span>
      <Layers terms={terms} />
    </span>
  )
}

export function Fractions() {
  return (
    <figure className='grid sm:grid-cols-2 gap-x-4 gap-y-10 py-2'>
      <Expanded
        name='φ'
        label='The golden ratio as a continued fraction. Every number in it is 1.'
        terms={[1, 1, 1, 1, 1, 1, 1]}
      />
      <Expanded
        name='√2'
        label='The square root of 2 as a continued fraction. The first number is 1, and every one after it is 2.'
        terms={[1, 2, 2, 2, 2, 2, 2]}
      />
      <span className='sm:col-span-2'>
        <Expanded
          large
          name='e'
          label='e as a continued fraction. The numbers are 2, 1, 2, 1, 1, 4, 1, 1, 6, and so on.'
          terms={[2, 1, 2, 1, 1, 4, 1, 1, 6]}
        />
      </span>
    </figure>
  )
}

// Where 1, 2 and 3 land, in each of their six orders. Swapping the inner two is
// the difference between a label above the line and the one below it.
const ORDERS = [
  { order: [1, 2, 3], over: 10, under: 7 },
  { order: [1, 3, 2], over: 9, under: 7 },
  { order: [2, 1, 3], over: 11, under: 4 },
  { order: [2, 3, 1], over: 9, under: 4 },
  { order: [3, 1, 2], over: 11, under: 3 },
  { order: [3, 2, 1], over: 10, under: 3 },
]

export function Orders() {
  const at = (value: number) => `${((value - 1) / 3) * 100}%`
  return (
    <figure className='py-2'>
      <span
        role='img'
        aria-label={`The numbers 1, 2 and 3 nested in each order. ${ORDERS.map(
          (o) => `${o.order.join(', ')} makes ${o.over}/${o.under}.`,
        ).join(' ')}`}
        className='block relative h-[164px] mx-5 text-[17px] leading-none text-rurikon-800'
        style={ROMAN}
      >
        <span className='absolute inset-x-0 top-[82px] border-t border-rurikon-300' />
        {[1, 2, 3, 4].map((n) => (
          <span
            key={n}
            className='absolute top-[77px] -translate-x-1/2 flex flex-col items-center text-[13px] text-rurikon-300'
            style={{ left: at(n) }}
          >
            <span className='h-[11px] border-l border-rurikon-300 mb-1' />
            {n}
          </span>
        ))}
        {ORDERS.map(({ order, over, under }) => {
          const above = order[1] < order[2]
          return (
            <span
              key={order.join()}
              className={cn(
                'absolute -translate-x-1/2 flex items-center gap-1.5',
                above ? 'bottom-[79px] flex-col' : 'top-[79px] flex-col-reverse',
              )}
              style={{ left: at(over / under) }}
            >
              <span className='text-[13px] text-rurikon-400 whitespace-nowrap'>
                {order.join(' ')}
              </span>
              <span className='flex flex-col items-center'>
                <span className='px-0.5 pb-0.5 border-b border-current'>{over}</span>
                <span className='pt-0.5'>{under}</span>
              </span>
              <span className='size-[7px] rounded-full bg-rurikon-800' />
            </span>
          )
        })}
      </span>
    </figure>
  )
}
