import { useState, useEffect, useCallback } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Divider from './components/Divider'
import './App.css'

// "Cloud tech by day, game dev by night": follow the visitor's clock until they choose.
function initialTheme() {
  try {
    const saved = localStorage.getItem('ay-theme')
    if (saved === 'day' || saved === 'night') return saved
  } catch {
    /* storage unavailable */
  }
  const hour = new Date().getHours()
  return hour >= 7 && hour < 19 ? 'day' : 'night'
}

function App() {
  const [theme, setTheme] = useState(initialTheme)
  const [filter, setFilter] = useState(null)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
  }, [theme])

  const changeTheme = useCallback(
    (next) => {
      const target = next || (theme === 'day' ? 'night' : 'day')
      if (target === theme) return
      setTheme(target)
      try {
        localStorage.setItem('ay-theme', target)
      } catch {
        /* storage unavailable */
      }
    },
    [theme]
  )

  const pickSkill = useCallback(
    (tag) => {
      setFilter(tag)
      document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
    },
    []
  )

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
          }
        })
      },
      { threshold: 0.1 }
    )

    document.querySelectorAll('.fade-in').forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <Navbar theme={theme} onTheme={changeTheme} />
      <Hero theme={theme} onTheme={changeTheme} />
      <About />
      <Divider to="alt" />
      <Projects filter={filter} onFilter={setFilter} />
      <Divider to="base" />
      <Skills filter={filter} onPick={pickSkill} />
      <Divider to="alt" />
      <Contact />
      <Footer />
    </>
  )
}

export default App
