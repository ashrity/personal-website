import { useEffect, useRef, useState } from 'react'

// A short, silent screen recording of the live project. It plays only while it is
// on screen, and a click pauses or resumes it.
export default function Demo({ video, poster, title }) {
  const ref = useRef(null)
  const wantsPlay = useRef(true)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) wantsPlay.current = false
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && wantsPlay.current) el.play().catch(() => {})
        else el.pause()
      },
      { threshold: 0.5 }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  const toggle = () => {
    const el = ref.current
    wantsPlay.current = el.paused
    if (el.paused) el.play().catch(() => {})
    else el.pause()
  }

  return (
    <button
      className={`project-demo ${playing ? 'playing' : ''}`}
      onClick={toggle}
      aria-label={`${playing ? 'Pause' : 'Play'} the ${title} demo`}
    >
      <video
        ref={ref}
        src={video}
        poster={poster}
        width="960"
        height="600"
        muted
        loop
        playsInline
        preload="none"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />
      <span className="demo-badge">{playing ? 'Demo' : '▶ Play demo'}</span>
    </button>
  )
}
