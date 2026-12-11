import { useEffect, useRef, useState } from 'react'
import { useAchievements } from '../game/achievements'

const H = 300
const G = 1500
const R = 14
const RIM = 27
const FLOOR = 22

const PALETTES = {
  day: { ink: '#14213d', soft: 'rgba(20,33,61,0.18)', rim: '#f0653f', ball: '#f58a3c', line: '#7a3d12', board: '#ffffff', accent: '#3b6ef5' },
  night: { ink: '#eef0ff', soft: 'rgba(238,240,255,0.2)', rim: '#ff5fa2', ball: '#ff9a3c', line: '#5a2a08', board: '#23235a', accent: '#3df5c8' },
}

export default function Hoops({ theme }) {
  const { unlock } = useAchievements()
  const canvasRef = useRef(null)
  const themeRef = useRef(theme)
  const [score, setScore] = useState(0)
  const [streak, setStreak] = useState(0)
  const [best, setBest] = useState(() => {
    try {
      return Number(localStorage.getItem('ay-hoops-best')) || 0
    } catch {
      return 0
    }
  })

  useEffect(() => {
    themeRef.current = theme
  }, [theme])

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    let w = 0
    let raf = 0
    let running = false
    let last = 0
    const s = {
      ball: { x: 0, y: 0, vx: 0, vy: 0, spin: 0 },
      hoop: { x: 0, y: 130 },
      mode: 'idle',
      drag: null,
      t: 0,
      scored: false,
      bounces: 0,
      flash: 0,
      streak: 0,
      best: 0,
      clock: 0,
    }

    const home = () => ({ x: Math.max(56, w * 0.16), y: H - 74 })
    const placeHoop = (random) => {
      s.hoop.x = random ? w * (0.55 + Math.random() * 0.3) : w * 0.78
      s.hoop.y = random ? 100 + Math.random() * 80 : 130
    }
    const reset = () => {
      Object.assign(s.ball, home(), { vx: 0, vy: 0 })
      s.mode = 'idle'
      s.scored = false
      s.bounces = 0
      s.t = 0
    }
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = canvas.clientWidth
      canvas.width = w * dpr
      canvas.height = H * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      placeHoop(false)
      reset()
    }

    const point = (e) => {
      const r = canvas.getBoundingClientRect()
      return { x: e.clientX - r.left, y: e.clientY - r.top }
    }
    const launch = () => {
      let vx = (s.drag.sx - s.drag.x) * 6.5
      let vy = (s.drag.sy - s.drag.y) * 6.5
      const mag = Math.hypot(vx, vy)
      const cap = 1350
      if (mag > cap) {
        vx *= cap / mag
        vy *= cap / mag
      }
      return { vx, vy, mag: Math.min(mag, cap) }
    }
    const down = (e) => {
      if (s.mode !== 'idle') return
      const p = point(e)
      s.mode = 'aim'
      s.drag = { sx: p.x, sy: p.y, x: p.x, y: p.y }
      canvas.setPointerCapture(e.pointerId)
    }
    const move = (e) => {
      if (s.mode !== 'aim') return
      Object.assign(s.drag, point(e))
    }
    const up = () => {
      if (s.mode !== 'aim') return
      const v = launch()
      if (v.mag < 150) {
        s.mode = 'idle'
        return
      }
      s.ball.vx = v.vx
      s.ball.vy = v.vy
      s.mode = 'fly'
    }

    const finish = () => {
      if (s.scored) {
        placeHoop(true)
      } else if (s.streak) {
        s.streak = 0
        setStreak(0)
      }
      reset()
    }

    const step = (dt) => {
      const b = s.ball
      const hp = s.hoop
      const prevY = b.y
      b.vy += G * dt
      b.x += b.vx * dt
      b.y += b.vy * dt
      b.spin += b.vx * dt * 0.05

      for (const px of [hp.x - RIM, hp.x + RIM]) {
        const dx = b.x - px
        const dy = b.y - hp.y
        const d = Math.hypot(dx, dy) || 0.001
        if (d < R + 3) {
          const nx = dx / d
          const ny = dy / d
          const dot = b.vx * nx + b.vy * ny
          if (dot < 0) {
            b.vx -= 1.55 * dot * nx
            b.vy -= 1.55 * dot * ny
          }
          b.x = px + nx * (R + 3)
          b.y = hp.y + ny * (R + 3)
        }
      }

      const bx = hp.x + RIM + 7
      if (b.vx > 0 && b.x + R > bx && b.x < bx + R && b.y > hp.y - 74 && b.y < hp.y + 12) {
        b.x = bx - R
        b.vx *= -0.55
      }

      if (!s.scored && b.vy > 0 && prevY < hp.y && b.y >= hp.y && Math.abs(b.x - hp.x) < RIM - 5) {
        s.scored = true
        s.flash = 1
        s.streak += 1
        setScore((n) => n + 1)
        setStreak(s.streak)
        unlock('hoops')
        if (s.streak >= 3) unlock('streak')
        if (s.streak > s.best) {
          s.best = s.streak
          setBest((prev) => {
            const next = Math.max(prev, s.streak)
            try {
              localStorage.setItem('ay-hoops-best', String(next))
            } catch {
              /* storage unavailable */
            }
            return next
          })
        }
      }

      if (b.y > H - FLOOR - R) {
        b.y = H - FLOOR - R
        b.vy *= -0.55
        b.vx *= 0.8
        s.bounces += 1
      }
      if (b.x < R) {
        b.x = R
        b.vx *= -0.6
      } else if (b.x > w - R) {
        b.x = w - R
        b.vx *= -0.6
      }

      s.t += dt
      if (s.bounces >= (s.scored ? 1 : 3) || s.t > 5) finish()
    }

    const draw = () => {
      const c = PALETTES[themeRef.current] || PALETTES.day
      const b = s.ball
      const hp = s.hoop
      ctx.clearRect(0, 0, w, H)

      // court
      ctx.strokeStyle = c.soft
      ctx.lineWidth = 2
      ctx.beginPath()
      ctx.moveTo(0, H - FLOOR)
      ctx.lineTo(w, H - FLOOR)
      ctx.stroke()
      ctx.beginPath()
      ctx.arc(home().x, H - FLOOR, 46, Math.PI, 0)
      ctx.stroke()

      // backboard + pole
      const bx = hp.x + RIM + 7
      ctx.fillStyle = c.soft
      ctx.fillRect(bx + 5, hp.y - 20, 4, H - FLOOR - hp.y + 20)
      ctx.fillStyle = c.board
      ctx.strokeStyle = c.ink
      ctx.lineWidth = 2
      ctx.beginPath()
      ctx.rect(bx, hp.y - 74, 7, 86)
      ctx.fill()
      ctx.stroke()

      // net
      ctx.strokeStyle = c.soft
      ctx.lineWidth = 1.5
      ctx.beginPath()
      for (let i = 0; i <= 4; i++) {
        const tx = hp.x - RIM + (i * RIM) / 2
        const bxn = hp.x - RIM * 0.55 + (i * RIM * 0.55) / 2
        ctx.moveTo(tx, hp.y)
        ctx.lineTo(bxn, hp.y + 30)
      }
      ctx.moveTo(hp.x - RIM * 0.8, hp.y + 12)
      ctx.lineTo(hp.x + RIM * 0.8, hp.y + 12)
      ctx.moveTo(hp.x - RIM * 0.62, hp.y + 24)
      ctx.lineTo(hp.x + RIM * 0.62, hp.y + 24)
      ctx.stroke()

      // rim
      ctx.strokeStyle = c.rim
      ctx.lineWidth = 5
      ctx.lineCap = 'round'
      ctx.beginPath()
      ctx.moveTo(hp.x - RIM, hp.y)
      ctx.lineTo(hp.x + RIM + 6, hp.y)
      ctx.stroke()

      // aim guide
      if (s.mode === 'aim') {
        const v = launch()
        ctx.fillStyle = c.accent
        let x = b.x
        let y = b.y
        let vy = v.vy
        for (let i = 0; i < 22; i++) {
          const dt = 0.035
          vy += G * dt
          x += v.vx * dt
          y += vy * dt
          if (y > H - FLOOR) break
          ctx.globalAlpha = 1 - i / 24
          ctx.beginPath()
          ctx.arc(x, y, 3, 0, Math.PI * 2)
          ctx.fill()
        }
        ctx.globalAlpha = 1
      } else if (s.mode === 'idle') {
        const pulse = 0.5 + 0.5 * Math.sin(s.clock * 3.5)
        ctx.strokeStyle = c.accent
        ctx.globalAlpha = 0.6 - pulse * 0.5
        ctx.lineWidth = 2
        ctx.beginPath()
        ctx.arc(b.x, b.y, R + 6 + pulse * 10, 0, Math.PI * 2)
        ctx.stroke()
        ctx.globalAlpha = 1
      }

      // ball
      ctx.save()
      ctx.translate(b.x, b.y)
      ctx.rotate(b.spin)
      ctx.fillStyle = c.ball
      ctx.strokeStyle = c.line
      ctx.lineWidth = 1.5
      ctx.beginPath()
      ctx.arc(0, 0, R, 0, Math.PI * 2)
      ctx.fill()
      ctx.stroke()
      ctx.beginPath()
      ctx.moveTo(-R, 0)
      ctx.lineTo(R, 0)
      ctx.moveTo(0, -R)
      ctx.lineTo(0, R)
      ctx.arc(-R * 1.1, 0, R * 0.9, -0.9, 0.9)
      ctx.moveTo(R * 0.54, R * 0.7)
      ctx.arc(R * 1.1, 0, R * 0.9, Math.PI - 0.9, Math.PI + 0.9)
      ctx.stroke()
      ctx.restore()

      if (s.flash > 0) {
        ctx.globalAlpha = Math.min(1, s.flash * 1.5)
        ctx.fillStyle = c.rim
        ctx.font = '700 26px "Space Grotesk", sans-serif'
        ctx.textAlign = 'center'
        ctx.fillText(s.streak >= 3 ? `${s.streak} in a row!` : 'Swish!', hp.x, hp.y - 90 - (1 - s.flash) * 24)
        ctx.globalAlpha = 1
      }
    }

    const frame = (now) => {
      if (!running) return
      raf = requestAnimationFrame(frame)
      const dt = Math.min(0.033, (now - last) / 1000 || 0)
      last = now
      s.clock += dt
      if (s.flash > 0) s.flash = Math.max(0, s.flash - dt * 0.9)
      if (s.mode === 'fly') {
        for (let i = 0; i < 4 && s.mode === 'fly'; i++) step(dt / 4)
      }
      draw()
    }

    resize()
    draw()
    const ro = new ResizeObserver(() => {
      if (canvas.clientWidth !== w) resize()
      draw()
    })
    ro.observe(canvas)
    const io = new IntersectionObserver(([entry]) => {
      running = entry.isIntersecting
      cancelAnimationFrame(raf)
      if (running) {
        last = performance.now()
        raf = requestAnimationFrame(frame)
      }
    })
    io.observe(canvas)
    canvas.addEventListener('pointerdown', down)
    canvas.addEventListener('pointermove', move)
    canvas.addEventListener('pointerup', up)
    canvas.addEventListener('pointercancel', up)

    return () => {
      running = false
      cancelAnimationFrame(raf)
      ro.disconnect()
      io.disconnect()
      canvas.removeEventListener('pointerdown', down)
      canvas.removeEventListener('pointermove', move)
      canvas.removeEventListener('pointerup', up)
      canvas.removeEventListener('pointercancel', up)
    }
  }, [unlock])

  return (
    <div className="play-card hoops fade-in" id="court">
      <div className="play-bar">
        <span className="play-title">{'\u{1F3C0}'} Pull back anywhere, let go to shoot</span>
        <span className="hoops-stats">
          <span>Score <b>{score}</b></span>
          <span>Streak <b>{streak}</b></span>
          <span>Best <b>{best}</b></span>
        </span>
      </div>
      <canvas ref={canvasRef} className="hoops-canvas" style={{ height: H }} />
    </div>
  )
}
