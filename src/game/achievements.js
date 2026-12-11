import { createContext, useContext } from 'react'

export const ACHIEVEMENTS = [
  { id: 'daynight', icon: '\u{1F317}', title: 'Double Life', hint: 'Cloud by day, games by night. Flip the switch.' },
  { id: 'explorer', icon: '\u{1F9ED}', title: 'Full Tour', hint: 'Visit every section of the site.' },
  { id: 'filter', icon: '\u{1F9F0}', title: 'Loadout', hint: 'Filter the projects by a skill or tag.' },
  { id: 'project', icon: '\u{1F579}️', title: 'Player 2', hint: 'Open one of the projects.' },
  { id: 'hoops', icon: '\u{1F3C0}', title: 'Bucket!', hint: 'Sink a shot on the court.' },
  { id: 'streak', icon: '\u{1F525}', title: 'On Fire', hint: 'Make 3 shots in a row.' },
  { id: 'artist', icon: '\u{1F58D}\uFE0F', title: 'Doodler', hint: 'Draw something on the sketchpad.' },
  { id: 'konami', icon: '\u{1F47E}', title: 'Old School', hint: 'Some codes never die. ↑↑↓↓…' },
]

export const AchievementsContext = createContext(null)

export function useAchievements() {
  return useContext(AchievementsContext)
}
