import { useMemo } from 'react'

/** Decorative night-city silhouette with a few warm lit windows. */
export default function Skyline({ className = '' }) {
  const { buildings, windows } = useMemo(() => {
    let seed = 7
    const rnd = () => ((seed = (seed * 9301 + 49297) % 233280) / 233280)
    const b = []
    const wn = []
    let x = 0
    while (x < 1200) {
      const bw = 28 + rnd() * 44
      const bh = 24 + rnd() * 70
      b.push({ x, y: 120 - bh, w: bw, h: bh })
      if (rnd() > 0.55) wn.push({ x: x + 6 + rnd() * (bw - 14), y: 120 - bh + 8 + rnd() * (bh - 18) })
      if (rnd() > 0.7) wn.push({ x: x + 6 + rnd() * (bw - 14), y: 120 - bh + 8 + rnd() * (bh - 18) })
      x += bw + rnd() * 4
    }
    return { buildings: b, windows: wn }
  }, [])

  return (
    <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className={className} aria-hidden="true">
      <g fill="#050507">
        {buildings.map((b, i) => <rect key={i} x={b.x} y={b.y} width={b.w} height={b.h + 2} />)}
        <rect x="0" y="116" width="1200" height="4" />
      </g>
      <g fill="#c9a24b" opacity="0.75">
        {windows.map((w, i) => <rect key={i} x={w.x} y={w.y} width="3" height="4" />)}
      </g>
    </svg>
  )
}
