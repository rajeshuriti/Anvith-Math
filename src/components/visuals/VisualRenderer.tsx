import React from 'react'

// ===================================================================
// VisualRenderer
// -------------------------------------------------------------------
// Parses a compact "visual spec" string stored on Question /
// SubQuestion / MiniLesson objects and renders a small illustration
// to support visual learners.
//
// Spec format -> "type:args"
//   fraction:NUM/DEN                 shaded fraction bar/grid
//   fractionGrid:NUM1/DEN1|NUM2/DEN2 overlapping grid (fraction x fraction)
//   pattern:n1,n2,n3,...,?           sequence of boxes with step arrows
//   shapes:Name1,Name2,...           polygon icons + vertex counts
//   bars:Label1=val1,Label2=val2,... horizontal bar chart
//   cube:n|removeTop                 stacked n x n grid "layers"
//   angle:deg1|deg2                  two angles sharing a right-angle corner
//   ratio:a:b|LabelA|LabelB           segmented ratio bar
//   clock:HH:MM                      digital clock + mirrored reflection
// ===================================================================

const SHAPE_SIDES: Record<string, number> = {
  Triangle: 3,
  Quadrilateral: 4,
  Square: 4,
  Rectangle: 4,
  Pentagon: 5,
  Hexagon: 6,
  Heptagon: 7,
  Octagon: 8,
}

const SHAPE_COLORS = ['#a78bfa', '#f472b6', '#34d399', '#60a5fa', '#fbbf24', '#fb7185', '#38bdf8', '#facc15']

function regularPolygonPoints(sides: number, size = 38, cx = 50, cy = 52) {
  const pts: string[] = []
  const offset = -Math.PI / 2 + (sides % 2 === 0 ? Math.PI / sides : 0)
  for (let i = 0; i < sides; i++) {
    const angle = offset + (i * 2 * Math.PI) / sides
    pts.push(`${(cx + size * Math.cos(angle)).toFixed(1)},${(cy + size * Math.sin(angle)).toFixed(1)}`)
  }
  return pts.join(' ')
}

function VisualFrame({ children, label }: { children: React.ReactNode; label?: string }) {
  return (
    <div className="my-3 rounded-2xl border-2 border-dashed border-violet-200 bg-violet-50/60 p-3 sm:p-4 dark:border-violet-800 dark:bg-violet-950/30">
      <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4">{children}</div>
      {label && (
        <p className="mt-2 text-center text-xs font-bold text-violet-500 sm:text-sm dark:text-violet-300">{label}</p>
      )}
    </div>
  )
}

function FractionVisual({ args }: { args: string }) {
  const [numStr, denStr] = args.split('/')
  const num = parseInt(numStr, 10)
  const den = parseInt(denStr, 10)
  if (!den || Number.isNaN(num)) return null
  const cols = Math.min(den, 6)
  return (
    <VisualFrame label={`${num}/${den} shaded`}>
      <div className="grid gap-1.5" style={{ gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` }}>
        {Array.from({ length: den }).map((_, i) => (
          <div
            key={i}
            className={`h-9 w-9 rounded-md border-2 sm:h-12 sm:w-12 ${
              i < num
                ? 'border-violet-500 bg-violet-400 dark:bg-violet-500'
                : 'border-slate-300 bg-white dark:border-slate-600 dark:bg-slate-800'
            }`}
          />
        ))}
      </div>
    </VisualFrame>
  )
}

function FractionGridVisual({ args }: { args: string }) {
  const [aStr, bStr] = args.split('|')
  if (!aStr || !bStr) return null
  const [anStr, adStr] = aStr.split('/')
  const [bnStr, bdStr] = bStr.split('/')
  const an = Number(anStr)
  const ad = Number(adStr)
  const bn = Number(bnStr)
  const bd = Number(bdStr)
  if (!ad || !bd) return null
  const cells: { col: boolean; row: boolean }[] = []
  for (let r = 0; r < bd; r++) {
    for (let c = 0; c < ad; c++) {
      cells.push({ col: c < an, row: r < bn })
    }
  }
  return (
    <VisualFrame label={`${an}/${ad} of ${bn}/${bd} = ${an * bn}/${ad * bd}`}>
      <div
        className="grid gap-1 rounded-xl border-2 border-slate-300 p-1.5 dark:border-slate-600"
        style={{ gridTemplateColumns: `repeat(${ad}, minmax(0,1fr))` }}
      >
        {cells.map((cell, i) => {
          let cls = 'bg-white dark:bg-slate-800'
          if (cell.col && cell.row) cls = 'bg-violet-500 dark:bg-violet-400'
          else if (cell.col) cls = 'bg-sky-200 dark:bg-sky-800'
          else if (cell.row) cls = 'bg-amber-200 dark:bg-amber-800'
          return <div key={i} className={`h-10 w-10 rounded-sm border border-slate-200 sm:h-12 sm:w-12 dark:border-slate-700 ${cls}`} />
        })}
      </div>
    </VisualFrame>
  )
}

function PatternVisual({ args }: { args: string }) {
  const items = args.split(',').map((s) => s.trim())
  const nums = items.map((s) => (s === '?' ? null : Number(s)))
  return (
    <VisualFrame>
      {items.map((item, i) => {
        const cur = nums[i]
        const next = nums[i + 1]
        let diff: string | null = null
        if (i < items.length - 1) {
          diff = cur !== null && next !== null ? (next - cur >= 0 ? `+${next - cur}` : `${next - cur}`) : '?'
        }
        return (
          <React.Fragment key={i}>
            <div
              className={`flex h-12 w-12 items-center justify-center rounded-xl border-2 font-display text-lg font-extrabold sm:h-14 sm:w-14 sm:text-xl ${
                item === '?'
                  ? 'border-fuchsia-400 bg-fuchsia-100 text-fuchsia-600 dark:bg-fuchsia-900/40 dark:text-fuchsia-300'
                  : 'border-violet-300 bg-white text-violet-700 dark:border-violet-600 dark:bg-slate-800 dark:text-violet-200'
              }`}
            >
              {item}
            </div>
            {diff && (
              <div className="flex flex-col items-center text-violet-400 dark:text-violet-300">
                <span className="text-xs font-bold">{diff}</span>
                <span aria-hidden>→</span>
              </div>
            )}
          </React.Fragment>
        )
      })}
    </VisualFrame>
  )
}

function ShapesVisual({ args }: { args: string }) {
  const names = args.split(',').map((s) => s.trim()).filter(Boolean)
  return (
    <VisualFrame>
      {names.map((name, i) => {
        const sides = SHAPE_SIDES[name] ?? 0
        return (
          <div key={i} className="flex flex-col items-center gap-1">
            <svg viewBox="0 0 100 100" className="h-16 w-16 sm:h-20 sm:w-20">
              {name === 'Rectangle' ? (
                <rect x="8" y="26" width="84" height="48" rx="4" fill={SHAPE_COLORS[i % SHAPE_COLORS.length]} stroke="#1e293b" strokeWidth="3" className="dark:stroke-slate-200" />
              ) : sides > 0 ? (
                <polygon points={regularPolygonPoints(sides)} fill={SHAPE_COLORS[i % SHAPE_COLORS.length]} stroke="#1e293b" strokeWidth="3" strokeLinejoin="round" className="dark:stroke-slate-200" />
              ) : (
                <circle cx="50" cy="50" r="38" fill={SHAPE_COLORS[i % SHAPE_COLORS.length]} stroke="#1e293b" strokeWidth="3" className="dark:stroke-slate-200" />
              )}
            </svg>
            <span className="text-xs font-bold text-slate-600 dark:text-slate-300">{name}</span>
            <span className="text-[10px] font-semibold text-violet-500 dark:text-violet-300">{sides} vertices</span>
          </div>
        )
      })}
    </VisualFrame>
  )
}

function BarsVisual({ args }: { args: string }) {
  const items = args
    .split(',')
    .map((part) => {
      const [label, value] = part.split('=')
      return { label: (label ?? '').trim(), value: Number(value) }
    })
    .filter((i) => i.label)
  const max = Math.max(...items.map((i) => i.value), 1)
  const colors = ['bg-violet-400', 'bg-fuchsia-400', 'bg-emerald-400', 'bg-amber-400', 'bg-sky-400']
  return (
    <VisualFrame>
      <div className="w-full max-w-sm space-y-2">
        {items.map((item, i) => (
          <div key={i} className="flex items-center gap-2">
            <span className="w-20 shrink-0 text-right text-xs font-bold text-slate-600 sm:w-28 sm:text-sm dark:text-slate-300">{item.label}</span>
            <div className="h-5 flex-1 overflow-hidden rounded-full bg-slate-100 sm:h-6 dark:bg-slate-700">
              <div
                className={`flex h-full items-center justify-end rounded-full ${colors[i % colors.length]} pr-2 text-[10px] font-extrabold text-white transition-all duration-700 sm:text-xs`}
                style={{ width: `${Math.max((item.value / max) * 100, 12)}%` }}
              >
                {item.value}
              </div>
            </div>
          </div>
        ))}
      </div>
    </VisualFrame>
  )
}

function CubeVisual({ args }: { args: string }) {
  const [nStr, flag] = args.split('|')
  const n = Number(nStr) || 3
  const removeTop = flag === 'removeTop'
  const layerNames = ['Top Layer', 'Middle Layer', 'Bottom Layer']
  return (
    <VisualFrame>
      {layerNames.slice(0, n).map((layerName, li) => {
        const isRemoved = removeTop && li === 0
        return (
          <div key={li} className="flex flex-col items-center gap-1">
            <div
              className={`grid gap-1 rounded-lg border-2 p-1 ${
                isRemoved
                  ? 'border-rose-300 bg-rose-50 opacity-50 dark:border-rose-800 dark:bg-rose-950/40'
                  : 'border-violet-300 bg-white dark:border-violet-600 dark:bg-slate-800'
              }`}
              style={{ gridTemplateColumns: `repeat(${n}, minmax(0,1fr))` }}
            >
              {Array.from({ length: n * n }).map((_, ci) => (
                <div
                  key={ci}
                  className={`h-6 w-6 rounded-sm sm:h-8 sm:w-8 ${
                    isRemoved
                      ? 'border border-rose-300 bg-rose-100 dark:border-rose-700 dark:bg-rose-900/40'
                      : 'border border-violet-200 bg-violet-100 dark:border-violet-700 dark:bg-violet-900/40'
                  }`}
                />
              ))}
            </div>
            <span className={`text-[10px] font-bold sm:text-xs ${isRemoved ? 'text-rose-500 line-through' : 'text-slate-500 dark:text-slate-300'}`}>
              {layerName}
              {isRemoved ? ' (Removed)' : ''}
            </span>
          </div>
        )
      })}
    </VisualFrame>
  )
}

function AngleVisual({ args }: { args: string }) {
  const [aStr, bStr] = args.split('|')
  const a = Number(aStr)
  const b = bStr ? Number(bStr) : 90 - a
  const origin = { x: 14, y: 106 }
  const radius = 70
  const rad = (a * Math.PI) / 180
  const midX = origin.x + radius * Math.cos(rad)
  const midY = origin.y - radius * Math.sin(rad)
  return (
    <VisualFrame label={`${a}° + ${b}° = 90° (complementary angles)`}>
      <svg viewBox="0 0 120 120" className="h-32 w-32 sm:h-40 sm:w-40">
        <line x1={origin.x} y1={origin.y} x2={origin.x + radius + 12} y2={origin.y} stroke="currentColor" strokeWidth="2" className="text-slate-400" />
        <line x1={origin.x} y1={origin.y} x2={origin.x} y2={origin.y - radius - 12} stroke="currentColor" strokeWidth="2" className="text-slate-400" />
        <line x1={origin.x} y1={origin.y} x2={midX} y2={midY} stroke="#a855f7" strokeWidth="3" />
        <path
          d={`M ${origin.x + 26} ${origin.y} A 26 26 0 0 0 ${(origin.x + 26 * Math.cos(rad)).toFixed(1)} ${(origin.y - 26 * Math.sin(rad)).toFixed(1)}`}
          fill="none"
          stroke="#fb7185"
          strokeWidth="2.5"
        />
        <text x={origin.x + 30} y={origin.y - 10} fontSize="13" fill="#e11d48" fontWeight="bold">
          {a}°
        </text>
        <path
          d={`M ${(origin.x + 16 * Math.cos(rad)).toFixed(1)} ${(origin.y - 16 * Math.sin(rad)).toFixed(1)} A 16 16 0 0 0 ${origin.x} ${origin.y - 16}`}
          fill="none"
          stroke="#34d399"
          strokeWidth="2.5"
        />
        <text x={origin.x + 4} y={origin.y - 28} fontSize="13" fill="#059669" fontWeight="bold">
          {b}°
        </text>
        <rect x={origin.x} y={origin.y - 8} width="8" height="8" fill="none" stroke="#94a3b8" strokeWidth="1.5" />
      </svg>
    </VisualFrame>
  )
}

function RatioVisual({ args }: { args: string }) {
  const [ratioStr, labelARaw, labelBRaw] = args.split('|')
  const [aStr, bStr] = (ratioStr ?? '').split(':')
  const a = Number(aStr)
  const b = Number(bStr)
  if (!a || !b) return null
  const labelA = labelARaw || 'A'
  const labelB = labelBRaw || 'B'
  const total = a + b
  return (
    <VisualFrame label={`${labelA} : ${labelB} = ${a} : ${b}`}>
      <div className="w-full max-w-sm">
        <div className="flex overflow-hidden rounded-full border-2 border-slate-200 dark:border-slate-600">
          {Array.from({ length: total }).map((_, i) => (
            <div key={i} className={`h-7 flex-1 sm:h-8 ${i < a ? 'bg-sky-400' : 'bg-rose-400'} ${i > 0 ? 'border-l border-white/40' : ''}`} />
          ))}
        </div>
        <div className="mt-1 flex justify-between text-xs font-bold sm:text-sm">
          <span className="text-sky-600 dark:text-sky-300">
            {labelA} ({a})
          </span>
          <span className="text-rose-600 dark:text-rose-300">
            {labelB} ({b})
          </span>
        </div>
      </div>
    </VisualFrame>
  )
}

function ClockVisual({ args }: { args: string }) {
  const time = args.trim()
  return (
    <VisualFrame>
      <div className="flex flex-col items-center gap-1">
        <div className="rounded-xl border-4 border-slate-700 bg-slate-900 px-4 py-2 font-mono text-2xl font-bold tracking-widest text-emerald-400 shadow-inner sm:text-3xl">
          {time}
        </div>
        <span className="text-xs font-bold text-slate-500 dark:text-slate-300">On the clock</span>
      </div>
      <div className="text-3xl">🪞</div>
      <div className="flex flex-col items-center gap-1">
        <div
          className="rounded-xl border-4 border-slate-700 bg-slate-900 px-4 py-2 font-mono text-2xl font-bold tracking-widest text-emerald-400 shadow-inner sm:text-3xl"
          style={{ transform: 'scaleX(-1)' }}
        >
          {time}
        </div>
        <span className="text-xs font-bold text-slate-500 dark:text-slate-300">In the mirror</span>
      </div>
    </VisualFrame>
  )
}

export default function VisualRenderer({ spec }: { spec?: string }) {
  if (!spec) return null
  const sep = spec.indexOf(':')
  if (sep === -1) return null
  const type = spec.slice(0, sep)
  const args = spec.slice(sep + 1)

  switch (type) {
    case 'fraction':
      return <FractionVisual args={args} />
    case 'fractionGrid':
      return <FractionGridVisual args={args} />
    case 'pattern':
      return <PatternVisual args={args} />
    case 'shapes':
      return <ShapesVisual args={args} />
    case 'bars':
      return <BarsVisual args={args} />
    case 'cube':
      return <CubeVisual args={args} />
    case 'angle':
      return <AngleVisual args={args} />
    case 'ratio':
      return <RatioVisual args={args} />
    case 'clock':
      return <ClockVisual args={args} />
    default:
      return null
  }
}
