import { useEffect, useRef, useState } from 'react'
import { useAchievements } from '../game/achievements'

const H = 300
const INKS = {
  day: ['#14213d', '#3b6ef5', '#f0653f', '#16a5c4'],
  night: ['#eef0ff', '#8f73ff', '#ff5fa2', '#3df5c8'],
}

export default function Sketchpad({ theme }) {
  const { unlock } = useAchievements()
  const canvasRef = useRef(null)
  const apiRef = useRef(null)
  const inkRef = useRef(0)
  const themeRef = useRef(theme)
  const [ink, setInk] = useState(0)
  const [empty, setEmpty] = useState(true)

  useEffect(() => {
    themeRef.current = theme
    apiRef.current?.redraw()
  }, [theme])

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    // strokes are stored in 0..1 coordinates so they survive resizes and theme flips
    const strokes = []
    let current = null
    let w = 0

    const redraw = () => {
      const colors = INKS[themeRef.current] || INKS.day
      ctx.clearRect(0, 0, w, H)
      ctx.lineWidth = 3.5
      ctx.lineCap = 'round'
      ctx.lineJoin = 'round'
      for (const s of strokes) {
        ctx.strokeStyle = ctx.fillStyle = colors[s.ink]
        ctx.beginPath()
        if (s.pts.length === 1) {
          ctx.arc(s.pts[0][0] * w, s.pts[0][1] * H, 2, 0, Math.PI * 2)
          ctx.fill()
          continue
        }
        s.pts.forEach(([x, y], i) => (i ? ctx.lineTo(x * w, y * H) : ctx.moveTo(x * w, y * H)))
        ctx.stroke()
      }
    }
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      w = canvas.clientWidth
      canvas.width = w * dpr
      canvas.height = H * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      redraw()
    }
    const point = (e) => {
      const r = canvas.getBoundingClientRect()
      return [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height]
    }
    const down = (e) => {
      current = { ink: inkRef.current, pts: [point(e)] }
      strokes.push(current)
      canvas.setPointerCapture(e.pointerId)
      setEmpty(false)
      redraw()
    }
    const move = (e) => {
      if (!current) return
      current.pts.push(point(e))
      redraw()
    }
    const up = () => {
      if (current && current.pts.length > 8) unlock('artist')
      current = null
    }

    apiRef.current = {
      redraw,
      clear: () => {
        strokes.length = 0
        redraw()
        setEmpty(true)
      },
    }
    resize()
    const ro = new ResizeObserver(resize)
    ro.observe(canvas)
    canvas.addEventListener('pointerdown', down)
    canvas.addEventListener('pointermove', move)
    canvas.addEventListener('pointerup', up)
    canvas.addEventListener('pointercancel', up)
    return () => {
      ro.disconnect()
      canvas.removeEventListener('pointerdown', down)
      canvas.removeEventListener('pointermove', move)
      canvas.removeEventListener('pointerup', up)
      canvas.removeEventListener('pointercancel', up)
    }
  }, [unlock])

  const colors = INKS[theme] || INKS.day

  return (
    <div className="play-card sketch fade-in" id="sketchpad">
      <div className="play-bar">
        <span className="play-title">{'\u{1F58D}️'} Draw something</span>
        <span className="sketch-tools">
          {colors.map((color, i) => (
            <button
              key={color}
              className={`ink ${ink === i ? 'on' : ''}`}
              style={{ background: color }}
              aria-label={`Ink ${i + 1}`}
              aria-pressed={ink === i}
              onClick={() => {
                inkRef.current = i
                setInk(i)
              }}
            />
          ))}
          <button className="sketch-clear" onClick={() => apiRef.current?.clear()} disabled={empty}>
            Clear
          </button>
        </span>
      </div>
      <canvas ref={canvasRef} className="sketch-canvas" style={{ height: H }} />
    </div>
  )
}
