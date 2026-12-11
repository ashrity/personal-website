import { useEffect, useRef } from 'react'

const PUFFS = [
  [-42, 8, 24],
  [-14, -8, 34],
  [22, -2, 29],
  [50, 10, 21],
]

function makeCloud(x, y) {
  return {
    x,
    y,
    s: 0.55 + Math.random() * 0.7,
    v: 0.004 + Math.random() * 0.01,
    pop: 0,
  }
}

export default function Sky({ theme }) {
  const canvasRef = useRef(null)
  const themeRef = useRef(theme)
  const repaintRef = useRef(null)

  useEffect(() => {
    themeRef.current = theme
    repaintRef.current?.()
  }, [theme])

  useEffect(() => {
    const canvas = canvasRef.current
    const host = canvas.parentElement
    const ctx = canvas.getContext('2d')
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let w = 0
    let h = 0
    let raf = 0
    let last = performance.now()
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 }

    const stars = Array.from({ length: 150 }, () => ({
      x: Math.random(),
      y: Math.random(),
      r: Math.random() < 0.15 ? 3 : Math.random() < 0.5 ? 2 : 1,
      p: Math.random() * Math.PI * 2,
      d: 0.2 + Math.random() * 0.8,
    }))
    const clouds = Array.from({ length: 7 }, () => {
      const c = makeCloud(Math.random() * 1.2 - 0.1, 0.08 + Math.random() * 0.75)
      c.pop = 1
      return c
    })
    const shooting = []

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = host.clientWidth
      h = host.clientHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }

    const onMove = (e) => {
      mouse.tx = e.clientX / window.innerWidth - 0.5
      mouse.ty = e.clientY / window.innerHeight - 0.5
    }

    const onDown = (e) => {
      if (e.target.closest('a, button')) return
      const rect = canvas.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top
      if (themeRef.current === 'night') {
        const dir = Math.random() > 0.5 ? 1 : -1
        shooting.push({ x, y, vx: dir * (520 + Math.random() * 300), vy: 180 + Math.random() * 160, life: 1 })
      } else {
        clouds.push(makeCloud(x / w, y / h))
        if (clouds.length > 16) clouds.shift()
      }
    }

    const drawNight = (t, dt) => {
      for (const s of stars) {
        const a = 0.35 + 0.65 * Math.abs(Math.sin(t * 0.0012 + s.p))
        ctx.fillStyle = `rgba(${s.r === 3 ? '61,245,200' : '238,240,255'},${a})`
        const x = s.x * w - mouse.x * 50 * s.d
        const y = s.y * h - mouse.y * 30 * s.d
        ctx.fillRect(Math.round(x), Math.round(y), s.r, s.r)
      }
      for (let i = shooting.length - 1; i >= 0; i--) {
        const s = shooting[i]
        s.x += s.vx * dt
        s.y += s.vy * dt
        s.life -= dt * 0.9
        if (s.life <= 0) {
          shooting.splice(i, 1)
          continue
        }
        const tx = s.x - s.vx * 0.16
        const ty = s.y - s.vy * 0.16
        const g = ctx.createLinearGradient(s.x, s.y, tx, ty)
        g.addColorStop(0, `rgba(255,255,255,${s.life})`)
        g.addColorStop(1, 'rgba(124,92,255,0)')
        ctx.strokeStyle = g
        ctx.lineWidth = 2
        ctx.beginPath()
        ctx.moveTo(s.x, s.y)
        ctx.lineTo(tx, ty)
        ctx.stroke()
      }
    }

    const drawDay = (dt) => {
      const base = w < 640 ? 0.7 : 1
      for (const c of clouds) {
        c.x += c.v * dt
        if (c.x > 1.2) c.x = -0.2
        c.pop = Math.min(1, c.pop + dt * 4)
        const k = c.s * base * (0.6 + 0.4 * c.pop)
        const x = c.x * w - mouse.x * 60 * c.s
        const y = c.y * h - mouse.y * 30 * c.s
        ctx.fillStyle = `rgba(255,255,255,${0.55 + 0.35 * c.s * c.pop})`
        ctx.beginPath()
        for (const [px, py, pr] of PUFFS) {
          ctx.moveTo(x + px * k + pr * k, y + py * k)
          ctx.arc(x + px * k, y + py * k, pr * k, 0, Math.PI * 2)
        }
        ctx.rect(x - 44 * k, y + 8 * k, 96 * k, 22 * k)
        ctx.fill()
      }
    }

    const frame = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      if (!still) raf = requestAnimationFrame(frame)
      if (canvas.getBoundingClientRect().bottom < 0) return
      mouse.x += (mouse.tx - mouse.x) * 0.06
      mouse.y += (mouse.ty - mouse.y) * 0.06
      ctx.clearRect(0, 0, w, h)
      if (themeRef.current === 'night') drawNight(now, dt)
      else drawDay(dt)
    }

    repaintRef.current = () => {
      if (still) frame(performance.now())
    }
    resize()
    const ro = new ResizeObserver(() => {
      resize()
      if (still) frame(performance.now())
    })
    ro.observe(host)
    window.addEventListener('pointermove', onMove)
    host.addEventListener('pointerdown', onDown)
    raf = requestAnimationFrame(frame)

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      window.removeEventListener('pointermove', onMove)
      host.removeEventListener('pointerdown', onDown)
    }
  }, [])

  return <canvas ref={canvasRef} className="sky" aria-hidden="true" />
}
