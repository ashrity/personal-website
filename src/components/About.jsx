import { useAchievements } from '../game/achievements'
import Hoops from './Hoops'
import Sketchpad from './Sketchpad'
import Stat from './Stat'
import Tilt from './Tilt'

const stats = [
  { value: '8+', label: 'Years Coding' },
  { value: 'Multitude', label: 'of Technologies' },
  { value: '3+', label: 'Professional Software Developer' },
  { value: '∞', label: 'Curiosity' },
]

export default function About({ theme }) {
  const { notify } = useAchievements()

  const toCourt = () => document.getElementById('court')?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  const toSketchpad = () =>
    document.getElementById('sketchpad')?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  const detroit = () =>
    notify({ icon: '\u{1F3C0}\u{1F3C8}', label: 'Motor City', text: 'Detroit basketball & football, win or lose' })
  const hint = () =>
    notify({ icon: '\u{1F3AE}', label: 'Cheat code', text: '↑ ↑ ↓ ↓ ← → ← → B A' })

  return (
    <section className="about" id="about">
      <div className="container">
        <p className="section-label fade-in">About Me</p>
        <h2 className="section-title fade-in">A bit about who I am</h2>
        <div className="about-grid">
          <div className="about-text fade-in">
            <p>
              I'm Ashrit Yerukola, a software developer with an interest in immerging
              technologies and creativity. I've dabbled in building simple video games,
              to merging my passion for fitness into applications,
              to gaining experience working in the cloud at my day job.
            </p>
            <p>
              I have experience working mostly in AWS Cloud as apart of my day job. I also have experience
              with JavaScript, C#, Python, and various
              frameworks and tools. I'm always eager to learn new technologies
              and take on challenges that push my skills forward.
            </p>
            <p>
              When I'm not coding, you'll find me exploring new tech,{' '}
              <button className="inline-play" onClick={hint}>playing video games</button>,{' '}
              <button className="inline-play" onClick={toCourt}>shooting hoops</button>,{' '}
              <button className="inline-play" onClick={toSketchpad}>drawing</button>,
              watching basketball and football (
              <button className="inline-play" onClick={detroit}>Detroit fan</button>),
              or working on personal projects that spark my curiosity.
            </p>
          </div>
          <div className="about-stats fade-in">
            {stats.map((stat) => (
              <Tilt className="stat-card" key={stat.label} max={12}>
                <Stat value={stat.value} />
                <div className="stat-label">{stat.label}</div>
              </Tilt>
            ))}
          </div>
        </div>
        <div className="playground">
          <Hoops theme={theme} />
          <Sketchpad theme={theme} />
        </div>
      </div>
    </section>
  )
}
