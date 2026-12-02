function StateLabel({
  x,
  y,
  n,
  className = 'fill-rurikon-700',
}: {
  x: number
  y: number
  n: number
  className?: string
}) {
  return (
    <text
      x={x}
      y={y}
      textAnchor='middle'
      className={`${className} text-[12px] font-mono`}
    >
      s
      <tspan fontSize='8.5' dy='3' dx='-0.5'>
        {n}
      </tspan>
    </text>
  )
}

function ArrowMarker({ id }: { id: string }) {
  return (
    <marker
      id={id}
      viewBox='0 0 10 10'
      refX='8'
      refY='5'
      markerWidth='10'
      markerHeight='10'
      markerUnits='userSpaceOnUse'
      orient='auto-start-reverse'
    >
      <path
        d='M 4.5 1.5 L 8 5 L 4.5 8.5'
        fill='none'
        className='stroke-rurikon-400'
        strokeWidth='1.25'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
    </marker>
  )
}

export function ContinuityDiagram() {
  return (
    <svg
      viewBox='0 0 560 190'
      className='block w-full'
      role='img'
      aria-label='A diagram comparing a sudden step from zero to one against a smooth continuous curve starting just above zero, labeled from rock and single cell to child.'
    >
      {/* Axes */}
      <line
        x1='48'
        y1='148'
        x2='520'
        y2='148'
        className='stroke-rurikon-200'
        strokeWidth='1'
        strokeLinecap='round'
      />
      <line
        x1='48'
        y1='24'
        x2='48'
        y2='148'
        className='stroke-rurikon-200'
        strokeWidth='1'
        strokeLinecap='round'
      />

      {/* Y-axis labels */}
      <text
        x='38'
        y='152'
        textAnchor='end'
        className='fill-rurikon-300 text-[11px] font-mono'
      >
        0
      </text>
      <text
        x='48'
        y='16'
        textAnchor='middle'
        className='fill-rurikon-400 text-[11px]'
      >
        intelligence
      </text>

      {/* Dashed step function (what we intuitively look for, but cannot find) */}
      <path
        d='M 48 148 L 284 148 L 284 44 L 512 44'
        fill='none'
        className='stroke-rurikon-200'
        strokeWidth='1.25'
        strokeDasharray='4 4'
        strokeLinecap='round'
        strokeLinejoin='round'
      />
      <circle
        cx='284'
        cy='96'
        r='9'
        fill='#fff'
        className='stroke-rurikon-200'
        strokeWidth='1'
      />
      <text
        x='284'
        y='100'
        textAnchor='middle'
        className='fill-rurikon-300 text-[11px]'
      >
        ?
      </text>

      {/* Smooth continuous curve (> 0 everywhere) */}
      <path
        d='M 48 144 C 160 143, 250 136, 330 102 C 395 74, 445 48, 512 36'
        fill='none'
        className='stroke-rurikon-600'
        strokeWidth='1.75'
        strokeLinecap='round'
      />

      {/* Sample points on the continuous curve */}
      <circle cx='68' cy='144' r='2.5' className='fill-rurikon-600' />
      <circle cx='146' cy='141' r='2.5' className='fill-rurikon-600' />
      <circle cx='492' cy='40' r='2.5' className='fill-rurikon-600' />

      {/* X-axis markers */}
      <text
        x='68'
        y='168'
        textAnchor='middle'
        className='fill-rurikon-400 text-[11px]'
      >
        rock
      </text>
      <text
        x='146'
        y='168'
        textAnchor='middle'
        className='fill-rurikon-400 text-[11px]'
      >
        cell
      </text>
      <text
        x='492'
        y='168'
        textAnchor='middle'
        className='fill-rurikon-400 text-[11px]'
      >
        child
      </text>
    </svg>
  )
}

export function StateLoopDiagram() {
  return (
    <svg
      viewBox='0 0 560 210'
      className='block w-full'
      role='img'
      aria-label='A diagram contrasting a pure function that maps input to output without storage, against a running program that passes state s0 to s1 to s2 through the function f.'
    >
      <defs>
        <ArrowMarker id='arrow-rurikon' />
      </defs>

      {/* Row 1: Pure function */}
      <text x='24' y='30' className='fill-rurikon-400 text-[11px]'>
        Pure function (no state)
      </text>

      <text x='150' y='64' textAnchor='end' className='fill-rurikon-500 text-[12px] font-mono'>
        input
      </text>
      <line
        x1='160'
        y1='60'
        x2='228'
        y2='60'
        className='stroke-rurikon-400'
        strokeWidth='1.25'
        strokeLinecap='round'
        markerEnd='url(#arrow-rurikon)'
      />
      <rect
        x='236'
        y='42'
        width='72'
        height='36'
        rx='4'
        className='fill-none stroke-rurikon-500'
        strokeWidth='1.25'
      />
      <text
        x='272'
        y='64'
        textAnchor='middle'
        className='fill-rurikon-700 text-[13px] font-mono'
      >
        f
      </text>
      <line
        x1='308'
        y1='60'
        x2='376'
        y2='60'
        className='stroke-rurikon-400'
        strokeWidth='1.25'
        strokeLinecap='round'
        markerEnd='url(#arrow-rurikon)'
      />
      <text x='386' y='64' textAnchor='start' className='fill-rurikon-500 text-[12px] font-mono'>
        output
      </text>

      {/* Divider */}
      <line
        x1='24'
        y1='102'
        x2='536'
        y2='102'
        className='stroke-rurikon-100'
        strokeWidth='1'
      />

      {/* Row 2: Running program */}
      <text x='24' y='128' className='fill-rurikon-400 text-[11px]'>
        Running program (state carried forward)
      </text>

      <StateLabel x={46} y={167} n={0} className='fill-rurikon-500' />
      <line
        x1='60'
        y1='164'
        x2='102'
        y2='164'
        className='stroke-rurikon-400'
        strokeWidth='1.25'
        strokeLinecap='round'
        markerEnd='url(#arrow-rurikon)'
      />

      <rect
        x='110'
        y='146'
        width='52'
        height='36'
        rx='4'
        className='fill-none stroke-rurikon-500'
        strokeWidth='1.25'
      />
      <text x='136' y='168' textAnchor='middle' className='fill-rurikon-700 text-[13px] font-mono'>
        f
      </text>

      <line
        x1='162'
        y1='164'
        x2='204'
        y2='164'
        className='stroke-rurikon-400'
        strokeWidth='1.25'
        strokeLinecap='round'
        markerEnd='url(#arrow-rurikon)'
      />
      <StateLabel x={220} y={167} n={1} className='fill-rurikon-500' />

      <line
        x1='234'
        y1='164'
        x2='276'
        y2='164'
        className='stroke-rurikon-400'
        strokeWidth='1.25'
        strokeLinecap='round'
        markerEnd='url(#arrow-rurikon)'
      />

      <rect
        x='284'
        y='146'
        width='52'
        height='36'
        rx='4'
        className='fill-none stroke-rurikon-500'
        strokeWidth='1.25'
      />
      <text x='310' y='168' textAnchor='middle' className='fill-rurikon-700 text-[13px] font-mono'>
        f
      </text>

      <line
        x1='336'
        y1='164'
        x2='378'
        y2='164'
        className='stroke-rurikon-400'
        strokeWidth='1.25'
        strokeLinecap='round'
        markerEnd='url(#arrow-rurikon)'
      />
      <StateLabel x={394} y={167} n={2} className='fill-rurikon-500' />

      <line
        x1='408'
        y1='164'
        x2='450'
        y2='164'
        className='stroke-rurikon-400'
        strokeWidth='1.25'
        strokeLinecap='round'
        markerEnd='url(#arrow-rurikon)'
      />

      <rect
        x='458'
        y='146'
        width='52'
        height='36'
        rx='4'
        className='fill-none stroke-rurikon-300'
        strokeWidth='1.25'
        strokeDasharray='3 3'
      />
      <text x='484' y='168' textAnchor='middle' className='fill-rurikon-400 text-[13px] font-mono'>
        …
      </text>
    </svg>
  )
}

export function PauseDiagram() {
  return (
    <svg
      viewBox='0 0 560 175'
      className='block w-full'
      role='img'
      aria-label='A diagram comparing outside clock time, where a system is paused for one day at state s1, with inside experience, where s0 goes directly to s1 to s2 to s3 with no gap.'
    >
      <defs>
        <ArrowMarker id='arrow-pause' />
      </defs>

      {/* Top track: Outside clock */}
      <text x='24' y='24' className='fill-rurikon-400 text-[11px]'>
        From the outside
      </text>

      <circle cx='56' cy='54' r='14' className='fill-none stroke-rurikon-500' strokeWidth='1.25' />
      <StateLabel x={56} y={57} n={0} />

      <line
        x1='70'
        y1='54'
        x2='116'
        y2='54'
        className='stroke-rurikon-400'
        strokeWidth='1.25'
        strokeLinecap='round'
        markerEnd='url(#arrow-pause)'
      />

      <circle cx='134' cy='54' r='14' className='fill-none stroke-rurikon-500' strokeWidth='1.25' />
      <StateLabel x={134} y={57} n={1} />

      {/* Pause gap */}
      <line
        x1='148'
        y1='54'
        x2='362'
        y2='54'
        className='stroke-rurikon-200'
        strokeWidth='1.25'
        strokeDasharray='4 4'
        strokeLinecap='round'
      />
      <text
        x='255'
        y='44'
        textAnchor='middle'
        className='fill-rurikon-300 text-[11px]'
      >
        paused for 1 day (no state change)
      </text>

      <circle cx='376' cy='54' r='14' className='fill-none stroke-rurikon-300' strokeWidth='1.25' strokeDasharray='3 2' />
      <StateLabel x={376} y={57} n={1} className='fill-rurikon-400' />

      <line
        x1='390'
        y1='54'
        x2='436'
        y2='54'
        className='stroke-rurikon-400'
        strokeWidth='1.25'
        strokeLinecap='round'
        markerEnd='url(#arrow-pause)'
      />

      <circle cx='454' cy='54' r='14' className='fill-none stroke-rurikon-500' strokeWidth='1.25' />
      <StateLabel x={454} y={57} n={2} />

      <line
        x1='468'
        y1='54'
        x2='508'
        y2='54'
        className='stroke-rurikon-400'
        strokeWidth='1.25'
        strokeLinecap='round'
        markerEnd='url(#arrow-pause)'
      />
      <text x='524' y='58' textAnchor='middle' className='fill-rurikon-400 text-[12px] font-mono'>
        …
      </text>

      {/* Bottom track: Inside experience */}
      <text x='24' y='112' className='fill-rurikon-400 text-[11px]'>
        From the inside
      </text>

      <circle cx='56' cy='142' r='14' className='fill-none stroke-rurikon-500' strokeWidth='1.25' />
      <StateLabel x={56} y={145} n={0} />

      <line
        x1='70'
        y1='142'
        x2='116'
        y2='142'
        className='stroke-rurikon-400'
        strokeWidth='1.25'
        strokeLinecap='round'
        markerEnd='url(#arrow-pause)'
      />

      <circle cx='134' cy='142' r='14' className='fill-none stroke-rurikon-500' strokeWidth='1.25' />
      <StateLabel x={134} y={145} n={1} />

      <line
        x1='148'
        y1='142'
        x2='194'
        y2='142'
        className='stroke-rurikon-400'
        strokeWidth='1.25'
        strokeLinecap='round'
        markerEnd='url(#arrow-pause)'
      />

      <circle cx='212' cy='142' r='14' className='fill-none stroke-rurikon-500' strokeWidth='1.25' />
      <StateLabel x={212} y={145} n={2} />

      <line
        x1='226'
        y1='142'
        x2='266'
        y2='142'
        className='stroke-rurikon-400'
        strokeWidth='1.25'
        strokeLinecap='round'
        markerEnd='url(#arrow-pause)'
      />
      <text x='282' y='146' textAnchor='middle' className='fill-rurikon-400 text-[12px] font-mono'>
        …
      </text>
    </svg>
  )
}
