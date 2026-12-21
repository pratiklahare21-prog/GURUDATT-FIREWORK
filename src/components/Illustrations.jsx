// Hand-built SVG illustrations (gold / coral / mist on plum). No external images.

const rays = (cx, cy, r1, r2, n, rot = 0) =>
  Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2 + rot
    return [cx + Math.cos(a) * r1, cy + Math.sin(a) * r1, cx + Math.cos(a) * r2, cy + Math.sin(a) * r2]
  })

function Burst({ cx, cy, r1 = 10, r2 = 40, n = 16, color = '#c9a24b', rot = 0, dots = true }) {
  const [X, Y, R1, R2] = [cx, cy, r1, r2].map(Number)
  return (
    <g stroke={color} strokeWidth="2" strokeLinecap="round">
      {rays(X, Y, R1, R2, n, rot).map(([x1, y1, x2, y2], i) => (
        <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} opacity={i % 2 ? 0.55 : 1} />
      ))}
      {dots && rays(X, Y, R2 + 7, R2 + 7, n, rot + Math.PI / n).map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="1.8" fill={color} stroke="none" />
      ))}
    </g>
  )
}

const Frame = ({ children, label }) => (
  <svg viewBox="0 0 240 200" role="img" aria-label={label} className="h-full w-full">
    <defs>
      <radialGradient id="sky" cx="50%" cy="40%" r="75%">
        <stop offset="0" stopColor="#2b2b36" />
        <stop offset="1" stopColor="#0f0f14" />
      </radialGradient>
    </defs>
    <rect width="240" height="200" fill="url(#sky)" />
    {children}
  </svg>
)

export function DiyaScene() {
  return (
    <Frame label="Illustration of a glowing diya lamp under fireworks">
      <Burst cx="60" cy="56" r2="30" n={14} />
      <Burst cx="182" cy="44" r2="22" n={12} color="#c25b5e" rot={0.2} />
      <circle cx="120" cy="140" r="52" fill="#c9a24b" opacity="0.12" />
      <path d="M70 140 Q120 190 170 140 Z" fill="#c9a24b" />
      <path d="M70 140 Q120 190 170 140" fill="none" stroke="#f1dca0" strokeWidth="2" />
      <rect x="82" y="150" width="76" height="3" rx="1.5" fill="#9c7a2e" opacity="0.6" />
      <g className="anim-flicker">
        <path d="M120 138 C106 120 116 104 120 92 C124 104 134 120 120 138Z" fill="#ff9a3c" />
        <path d="M120 136 C112 124 118 114 120 108 C122 114 128 124 120 136Z" fill="#f1dca0" />
      </g>
      <g fill="#f4efe6" opacity="0.8">
        <circle cx="30" cy="110" r="1.5" /><circle cx="210" cy="100" r="1.5" /><circle cx="40" cy="170" r="1.5" /><circle cx="205" cy="165" r="1.5" />
      </g>
    </Frame>
  )
}

export function HeartScene() {
  const heart = 'M120 150 C60 112 70 66 100 66 C112 66 120 76 120 82 C120 76 128 66 140 66 C170 66 180 112 120 150Z'
  return (
    <Frame label="Illustration of a heart-shaped firework for celebrations">
      <Burst cx="120" cy="104" r1="52" r2="78" n={22} color="#c25b5e" />
      <path d={heart} fill="#c9a24b" opacity="0.95" />
      <path d={heart} fill="none" stroke="#f1dca0" strokeWidth="2" />
      <g fill="#f4efe6" opacity="0.85">
        <circle cx="28" cy="40" r="1.6" /><circle cx="214" cy="52" r="1.6" /><circle cx="30" cy="164" r="1.6" /><circle cx="212" cy="170" r="1.6" />
      </g>
    </Frame>
  )
}

export function LanternScene() {
  return (
    <Frame label="Illustration of a lantern with a starry night">
      <Burst cx="190" cy="48" r2="24" n={12} color="#e2c57a" />
      <line x1="120" y1="0" x2="120" y2="46" stroke="#c9a24b" strokeWidth="2" />
      <g className="anim-drift">
        <rect x="100" y="44" width="40" height="8" rx="3" fill="#c9a24b" />
        <path d="M104 52 Q82 100 104 148 H136 Q158 100 136 52Z" fill="#c25b5e" />
        <path d="M104 52 Q82 100 104 148 H136 Q158 100 136 52Z" fill="none" stroke="#f1dca0" strokeWidth="2" />
        <path d="M120 52 Q108 100 120 148 Q132 100 120 52Z" fill="#ffb347" opacity="0.65" />
        <rect x="102" y="146" width="36" height="8" rx="3" fill="#c9a24b" />
        <line x1="120" y1="154" x2="120" y2="176" stroke="#c9a24b" strokeWidth="2" />
        <circle cx="120" cy="180" r="4" fill="#c9a24b" />
      </g>
      <g fill="#f4efe6" opacity="0.8">
        <circle cx="34" cy="60" r="1.6" /><circle cx="52" cy="140" r="1.6" /><circle cx="205" cy="150" r="1.6" />
      </g>
    </Frame>
  )
}

export function SparklerScene() {
  return (
    <Frame label="Illustration of a sparkler glowing in the night">
      <g transform="rotate(-24 120 120)">
        <rect x="117" y="96" width="6" height="96" rx="3" fill="#f4efe6" opacity="0.85" />
        <Burst cx="120" cy="86" r1="6" r2="42" n={18} color="#f1dca0" />
        <circle cx="120" cy="86" r="8" fill="#fff6d6" />
      </g>
      <g fill="#c9a24b">
        <circle cx="44" cy="52" r="2" /><circle cx="200" cy="64" r="2.4" /><circle cx="196" cy="150" r="1.8" /><circle cx="36" cy="150" r="1.8" />
      </g>
    </Frame>
  )
}

/** Large hero-style picture for the About panel. */
export function GrandFinale() {
  return (
    <svg viewBox="0 0 400 480" role="img" aria-label="Illustration of fireworks over a night skyline" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
      <defs>
        <linearGradient id="gf" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#0b0b0f" />
          <stop offset="0.6" stopColor="#17171d" />
          <stop offset="1" stopColor="#2b2b36" />
        </linearGradient>
      </defs>
      <rect width="400" height="480" fill="url(#gf)" />
      <Burst cx="200" cy="150" r1="14" r2="90" n={26} />
      <Burst cx="92" cy="258" r2="44" n={16} color="#c25b5e" rot={0.3} />
      <Burst cx="318" cy="238" r2="52" n={18} color="#e2c57a" rot={0.1} />
      <Burst cx="300" cy="90" r2="26" n={12} color="#f4efe6" />
      <g fill="#f4efe6" opacity="0.8">
        {[[40, 60], [360, 150], [60, 140], [150, 40], [350, 330], [30, 330]].map(([x, y], i) => <circle key={i} cx={x} cy={y} r="1.8" />)}
      </g>
      <g fill="#050507">
        <rect x="0" y="380" width="46" height="100" /><rect x="50" y="350" width="38" height="130" /><rect x="92" y="392" width="52" height="88" />
        <rect x="148" y="360" width="34" height="120" /><path d="M186 480V376q22-40 44 0v104Z" /><rect x="234" y="388" width="48" height="92" />
        <rect x="286" y="352" width="40" height="128" /><rect x="330" y="384" width="70" height="96" />
      </g>
      <g fill="#c9a24b" opacity="0.8">
        {[[60, 372], [70, 400], [160, 380], [300, 372], [312, 410], [346, 404], [250, 410], [106, 412]].map(([x, y], i) => <rect key={i} x={x} y={y} width="4" height="5" />)}
      </g>
    </svg>
  )
}
