import { ACHIEVEMENTS, useAchievements } from '../game/achievements'

export default function Footer() {
  const { unlocked } = useAchievements()
  return (
    <footer className="footer">
      <div className="container">
        <p className="footer-tagline">Built with curiosity & too much coffee</p>
        <p>&copy; {new Date().getFullYear()} Ashrit Yerukola</p>
        <p className="footer-progress">
          {'\u{1F3C6}'} {unlocked.length}/{ACHIEVEMENTS.length} achievements found
        </p>
      </div>
    </footer>
  )
}
