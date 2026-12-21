import { useEffect, useRef } from 'react'

const COLORS = ['#c9a24b', '#e2c57a', '#ff9a3c', '#f4efe6', '#c25b5e', '#ffd9a0']
const rand = (a, b) => a + Math.random() * (b - a)

/** Slow, soft firework bursts. Pauses off-screen / hidden tab; off for reduced motion. */
export default function FireworksCanvas() {
  const ref = useRef(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const ctx = canvas.getContext('2d')
    let w = 0, h = 0, raf = 0, last = 0, nextLaunch = 600
    let running = true, onScreen = true
    const rockets = []
    const sparks = []

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = canvas.clientWidth
      h = canvas.clientHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const launch = () => {
      rockets.push({ x: rand(w * 0.12, w * 0.88), y: h * 0.78, ty: rand(h * 0.14, h * 0.45), vy: -rand(220, 300) })
    }

    const burst = (x, y) => {
      const heart = Math.random() < 0.22
      const count = w < 640 ? 34 : 56
      const base = COLORS[(Math.random() * COLORS.length) | 0]
      const alt = COLORS[(Math.random() * COLORS.length) | 0]
      for (let i = 0; i < count; i++) {
        const a = (i / count) * Math.PI * 2
        let vx, vy
        if (heart) {
          const t = a
          vx = (16 * Math.sin(t) ** 3) * 5.2
          vy = -(13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) * 5.2
        } else {
          const s = rand(50, 135) * (w < 640 ? 0.8 : 1)
          vx = Math.cos(a) * s
          vy = Math.sin(a) * s
        }
        sparks.push({ x, y, vx, vy, life: 1, decay: rand(0.35, 0.6), size: rand(1.2, 2.4), color: i % 3 === 0 ? alt : base })
      }
    }

    const frame = (t) => {
      raf = requestAnimationFrame(frame)
      if (!running || !onScreen) { last = t; return }
      const dt = Math.min((t - last) / 1000, 0.05)
      last = t

      ctx.globalCompositeOperation = 'destination-out'
      ctx.fillStyle = 'rgba(0,0,0,0.22)'
      ctx.fillRect(0, 0, w, h)
      ctx.globalCompositeOperation = 'lighter'

      nextLaunch -= dt * 1000
      if (nextLaunch <= 0 && rockets.length < 2) {
        launch()
        nextLaunch = rand(1700, 3000)
      }

      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i]
        r.y += r.vy * dt
        r.vy *= 0.985
        ctx.fillStyle = 'rgba(255,220,150,0.9)'
        ctx.fillRect(r.x, r.y, 2, 6)
        if (r.y <= r.ty || r.vy > -40) {
          burst(r.x, r.y)
          rockets.splice(i, 1)
        }
      }

      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i]
        s.vx *= 0.975
        s.vy = s.vy * 0.975 + 38 * dt
        s.x += s.vx * dt
        s.y += s.vy * dt
        s.life -= s.decay * dt
        if (s.life <= 0) { sparks.splice(i, 1); continue }
        ctx.globalAlpha = Math.max(s.life, 0)
        ctx.fillStyle = s.color
        ctx.beginPath()
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2)
        ctx.fill()
      }
      ctx.globalAlpha = 1
    }

    resize()
    raf = requestAnimationFrame(frame)
    const onVis = () => { running = !document.hidden }
    const io = new IntersectionObserver(([e]) => { onScreen = e.isIntersecting })
    io.observe(canvas)
    window.addEventListener('resize', resize)
    document.addEventListener('visibilitychange', onVis)
    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
      window.removeEventListener('resize', resize)
      document.removeEventListener('visibilitychange', onVis)
    }
  }, [])

  return <canvas ref={ref} className="absolute inset-0 h-full w-full" aria-hidden="true" />
}
