import { useEffect, useRef, useState } from 'react'

const GLYPHS = 'ABCDEFGHJKLMNPQRSTUVWXYZ#%&@<>/'

// Animates a stat value the first time it scrolls into view:
// numbers count up, words decode from scrambled glyphs.
export default function Stat({ value }) {
  const ref = useRef(null)
  const [text, setText] = useState(value)

  useEffect(() => {
    const el = ref.current
    const match = /^(\d+)(.*)$/.exec(value)
    const isWord = /^[A-Za-z]+$/.test(value)
    if ((!match && !isWord) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let raf = 0
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        io.disconnect()
        const start = performance.now()
        const duration = match ? 1100 : 1300
        const tick = (now) => {
          const p = Math.min(1, (now - start) / duration)
          if (match) {
            const eased = 1 - Math.pow(1 - p, 3)
            setText(`${Math.round(Number(match[1]) * eased)}${match[2]}`)
          } else {
            const done = Math.floor(p * value.length)
            let out = value.slice(0, done)
            for (let i = done; i < value.length; i++) out += GLYPHS[Math.floor(Math.random() * GLYPHS.length)]
            setText(out)
          }
          if (p < 1) raf = requestAnimationFrame(tick)
        }
        raf = requestAnimationFrame(tick)
      },
      { threshold: 0.6 }
    )
    io.observe(el)
    return () => {
      io.disconnect()
      cancelAnimationFrame(raf)
    }
  }, [value])

  return (
    <div className={`stat-number ${value === '∞' ? 'stat-infinity' : ''}`} ref={ref} aria-label={value}>
      {text}
    </div>
  )
}
