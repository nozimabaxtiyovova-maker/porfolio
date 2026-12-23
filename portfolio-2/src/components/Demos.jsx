// Har bir mavzu yonidagi kichik chizma (80×56). Ustiga olib borilganda bir qismi siljiydi.
const F = '#1f3d33'
const S = '#b9cfc0'
const A = '#f2a27a'
const B = '#f6d57e'
const W = '#ffffff'

const box = (x, y, w, h, fill, rx = 3) => <rect x={x} y={y} width={w} height={h} rx={rx} fill={fill} />
const line = (d, stroke = F, width = 3) => <path d={d} fill="none" stroke={stroke} strokeWidth={width} strokeLinecap="round" strokeLinejoin="round" />
const frame = <rect x="6" y="4" width="68" height="48" rx="7" fill={W} stroke={F} strokeWidth="2.5" />

const demos = {
  HTML: (
    <>
      {frame}
      {box(13, 11, 54, 8, F)}
      {box(13, 24, 24, 21, S)}
      {line('M43 27h23M43 34h23M43 41h13')}
    </>
  ),
  CSS: (
    <>
      <rect x="6" y="4" width="68" height="48" rx="7" fill={S} />
      <rect x="20" y="13" width="28" height="28" rx="5" fill={F} className="group-hover:rotate-45 group-hover:fill-[#b4532f]" />
      <circle cx="62" cy="16" r="5" fill={A} />
      <circle cx="62" cy="30" r="5" fill={B} />
      <circle cx="62" cy="43" r="5" fill={W} />
    </>
  ),
  'Git va GitHub': (
    <>
      {line('M14 40h52')}
      {line('M22 40c10 0 8-24 22-24h8c10 0 8 24 14 24', A)}
      <circle cx="14" cy="40" r="7" fill={F} />
      <circle cx="40" cy="40" r="7" fill={F} />
      <circle cx="66" cy="40" r="7" fill={F} />
      <circle cx="48" cy="16" r="7" fill={A} className="group-hover:translate-x-2" />
    </>
  ),
  JavaScript: (
    <>
      {box(8, 14, 48, 26, F, 13)}
      {line('M20 27h24', W)}
      <path d="M44 24l24 10-10 3-4 11z" fill={A} stroke={F} strokeWidth="2" strokeLinejoin="round" className="group-hover:-translate-x-1.5 group-hover:-translate-y-1" />
      {line('M62 12l5-6M69 20l8-2M55 8l1-6', B)}
    </>
  ),
  Bootstrap: (
    <>
      {frame}
      {[13, 23, 33, 43, 53, 63].map((x) => (
        <rect key={x} x={x} y="11" width="5" height="34" fill={S} opacity=".55" />
      ))}
      <rect x="13" y="16" width="25" height="24" rx="3" fill={F} className="group-hover:scale-y-75" />
      <rect x="43" y="16" width="25" height="24" rx="3" fill={A} className="group-hover:scale-y-75" />
    </>
  ),
  'Tailwind CSS': (
    <>
      {box(6, 6, 22, 11, S, 5.5)}
      {box(31, 6, 18, 11, B, 5.5)}
      {box(52, 6, 22, 11, S, 5.5)}
      {line('M40 21v8m-4-4l4 4 4-4')}
      <rect x="18" y="33" width="44" height="18" rx="9" fill={F} className="group-hover:scale-110" />
      {line('M31 42h18', W)}
    </>
  ),
  TypeScript: (
    <>
      <path d="M8 12h40l18 16-18 16H8z" fill={S} stroke={F} strokeWidth="2.5" strokeLinejoin="round" />
      {line('M17 22h18M26 22v14', F, 4)}
      <g className="group-hover:scale-125">
        <circle cx="66" cy="42" r="10" fill={A} />
        {line('M61 42l4 4 6-7')}
      </g>
    </>
  ),
  'Node.js': (
    <>
      {box(14, 4, 52, 14, F, 5)}
      {box(14, 21, 52, 14, F, 5)}
      {box(14, 38, 52, 14, F, 5)}
      {[11, 28, 45].map((y) => (
        <g key={y}>
          {line(`M38 ${y}h20`, S)}
          <circle cx="23" cy={y} r="3" fill={y === 28 ? B : A} className="group-hover:scale-150" />
        </g>
      ))}
    </>
  ),
  React: (
    <>
      {line('M40 18v10M18 38V28h44v10M40 28v10', F, 2)}
      {box(28, 4, 24, 16, F, 5)}
      {line('M37 9l-4 3 4 3M43 9l4 3-4 3', W, 2)}
      {[6, 30, 54].map((x, i) => (
        <rect key={x} x={x} y="38" width="20" height="14" rx="4" fill={[S, A, B][i]} className="group-hover:-translate-y-1" />
      ))}
    </>
  ),
  'Sun’iy intellekt bilan ishlash': (
    <>
      <path d="M8 12a8 8 0 018-8h34a8 8 0 018 8v18a8 8 0 01-8 8H26L14 48V38a8 8 0 01-6-8z" fill={S} stroke={F} strokeWidth="2.5" strokeLinejoin="round" />
      {line('M18 16h30M18 26h20')}
      <path d="M64 28c2 9 4 11 13 13-9 2-11 4-13 13-2-9-4-11-13-13 9-2 11-4 13-13z" fill={A} className="group-hover:rotate-90" />
    </>
  ),
}

export default function Demo({ name }) {
  return (
    <svg viewBox="0 0 80 56" aria-hidden="true" className="demo block w-full">
      {demos[name] ?? demos.HTML}
    </svg>
  )
}
