import { useCallback, useMemo, useRef, useState } from 'react'
import { ACHIEVEMENTS, AchievementsContext } from './achievements'

const KEY = 'ay-achievements'

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY))
    return Array.isArray(saved) ? saved.filter((id) => ACHIEVEMENTS.some((a) => a.id === id)) : []
  } catch {
    return []
  }
}

let nextToast = 0

export default function AchievementsProvider({ children }) {
  const [unlocked, setUnlocked] = useState(load)
  const [toasts, setToasts] = useState([])
  const unlockedRef = useRef(unlocked)

  const notify = useCallback((toast) => {
    const id = ++nextToast
    setToasts((list) => [...list.slice(-2), { id, ...toast }])
    setTimeout(() => setToasts((list) => list.filter((t) => t.id !== id)), 4200)
  }, [])

  const unlock = useCallback(
    (id) => {
      if (unlockedRef.current.includes(id)) return
      const achievement = ACHIEVEMENTS.find((a) => a.id === id)
      if (!achievement) return
      unlockedRef.current = [...unlockedRef.current, id]
      setUnlocked(unlockedRef.current)
      try {
        localStorage.setItem(KEY, JSON.stringify(unlockedRef.current))
      } catch {
        /* storage unavailable */
      }
      notify({ icon: achievement.icon, label: 'Achievement unlocked', text: achievement.title })
    },
    [notify]
  )

  const reset = useCallback(() => {
    unlockedRef.current = []
    setUnlocked([])
    try {
      localStorage.removeItem(KEY)
    } catch {
      /* storage unavailable */
    }
  }, [])

  const value = useMemo(() => ({ unlocked, unlock, notify, reset }), [unlocked, unlock, notify, reset])

  return (
    <AchievementsContext.Provider value={value}>
      {children}
      <div className="toasts" aria-live="polite">
        {toasts.map((t) => (
          <div className="toast" key={t.id}>
            <span className="toast-icon">{t.icon}</span>
            <span>
              {t.label && <span className="toast-label">{t.label}</span>}
              <span className="toast-text">{t.text}</span>
            </span>
          </div>
        ))}
      </div>
    </AchievementsContext.Provider>
  )
}
