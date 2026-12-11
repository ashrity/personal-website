import { useState, useEffect, useCallback } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Projects from './components/Projects'
import Skills from './components/Skills'
import Contact from './components/Contact'
import Footer from './components/Footer'
import { useAchievements } from './game/achievements'
import './App.css'

const SECTIONS = ['home', 'about', 'projects', 'skills', 'contact']
const KONAMI = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a']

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
  const { unlock } = useAchievements()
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
      unlock('daynight')
    },
    [theme, unlock]
  )

  const changeFilter = useCallback(
    (tag) => {
      setFilter(tag)
      if (tag) unlock('filter')
    },
    [unlock]
  )

  const pickSkill = useCallback(
    (tag) => {
      changeFilter(tag)
      document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
    },
    [changeFilter]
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

  useEffect(() => {
    const seen = new Set()
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) seen.add(entry.target.id)
        })
        if (seen.size === SECTIONS.length) {
          unlock('explorer')
          observer.disconnect()
        }
      },
      { rootMargin: '-45% 0px -45% 0px' }
    )
    SECTIONS.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [unlock])

  useEffect(() => {
    let position = 0
    let timer = 0
    const onKey = (e) => {
      const key = e.key.length === 1 ? e.key.toLowerCase() : e.key
      position = key === KONAMI[position] ? position + 1 : key === KONAMI[0] ? 1 : 0
      if (position === KONAMI.length) {
        position = 0
        unlock('konami')
        document.documentElement.classList.add('party')
        clearTimeout(timer)
        timer = setTimeout(() => document.documentElement.classList.remove('party'), 6000)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('keydown', onKey)
      clearTimeout(timer)
      document.documentElement.classList.remove('party')
    }
  }, [unlock])

  return (
    <>
      <Navbar theme={theme} onTheme={changeTheme} />
      <Hero theme={theme} onTheme={changeTheme} />
      <About theme={theme} />
      <Projects filter={filter} onFilter={changeFilter} />
      <Skills filter={filter} onPick={pickSkill} />
      <Contact />
      <Footer />
    </>
  )
}

export default App
