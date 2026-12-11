import { useState, useEffect, useRef } from 'react'
import { ACHIEVEMENTS, useAchievements } from '../game/achievements'

const navItems = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar({ theme, onTheme }) {
  const { unlocked, reset } = useAchievements()
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [trophiesOpen, setTrophiesOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const progressRef = useRef(null)
  const trophyRef = useRef(null)

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 50)

      const max = document.documentElement.scrollHeight - window.innerHeight
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`
      }

      const sections = navItems.map((item) => item.href.slice(1))
      for (const id of [...sections].reverse()) {
        const el = document.getElementById(id)
        if (el && el.getBoundingClientRect().top <= 150) {
          setActiveSection(id)
          break
        }
      }
    }
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (!trophiesOpen) return
    const close = (e) => {
      if (e.type === 'keydown' ? e.key === 'Escape' : !trophyRef.current?.contains(e.target)) setTrophiesOpen(false)
    }
    document.addEventListener('pointerdown', close)
    document.addEventListener('keydown', close)
    return () => {
      document.removeEventListener('pointerdown', close)
      document.removeEventListener('keydown', close)
    }
  }, [trophiesOpen])

  const night = theme === 'night'

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="xp-bar" aria-hidden="true">
        <div className="xp-fill" ref={progressRef} />
      </div>
      <div className="navbar-inner">
        <a href="#home" className="nav-logo">AY</a>
        <ul className={`nav-links ${menuOpen ? 'open' : ''}`}>
          {navItems.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className={activeSection === item.href.slice(1) ? 'active' : ''}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        <div className="nav-tools">
          <div className="trophies" ref={trophyRef}>
            <button
              className="trophy-btn"
              onClick={() => setTrophiesOpen((o) => !o)}
              aria-expanded={trophiesOpen}
              aria-label={`Achievements: ${unlocked.length} of ${ACHIEVEMENTS.length} unlocked`}
            >
              {'\u{1F3C6}'} <span>{unlocked.length}/{ACHIEVEMENTS.length}</span>
            </button>
            {trophiesOpen && (
              <div className="trophy-panel">
                <p className="trophy-heading">Achievements</p>
                <ul>
                  {ACHIEVEMENTS.map((a) => {
                    const got = unlocked.includes(a.id)
                    return (
                      <li key={a.id} className={got ? 'got' : ''}>
                        <span className="trophy-icon">{got ? a.icon : '\u{1F512}'}</span>
                        <span>
                          <b>{got ? a.title : '???'}</b>
                          <small>{a.hint}</small>
                        </span>
                      </li>
                    )
                  })}
                </ul>
                {unlocked.length > 0 && (
                  <button className="trophy-reset" onClick={reset}>Reset progress</button>
                )}
              </div>
            )}
          </div>
          <button
            className="theme-switch"
            role="switch"
            aria-checked={night}
            aria-label="Night mode"
            title={night ? 'Night: game dev' : 'Day: cloud tech'}
            onClick={() => onTheme()}
          >
            <span className="theme-knob">{night ? '\u{1F319}' : '☀️'}</span>
          </button>
          <button
            className={`nav-toggle ${menuOpen ? 'open' : ''}`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>
    </nav>
  )
}
