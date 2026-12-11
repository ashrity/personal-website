import { projects } from '../data/projects'

const skillCategories = [
  {
    title: 'Languages',
    icon: '\u{1F4BB}',
    skills: ['JavaScript', 'C#', 'Python', 'HTML/CSS'],
  },
  {
    title: 'Frameworks & Tools',
    icon: '\u{1F6E0}\uFE0F',
    skills: ['React', 'Unity', 'Node.js', 'Git'],
  },
  {
    title: 'Game Development',
    icon: '\u{1F3AE}',
    skills: ['Unity Engine', '2D Platformers', '3D Games', 'Game Physics'],
  },
  {
    title: 'Other',
    icon: '\u{1F31F}',
    skills: ['REST APIs', 'Responsive Design', 'Version Control', 'Problem Solving'],
  },
]

// skills that map onto a project tag become shortcuts into the filtered project list
const skillToTag = {
  JavaScript: 'JavaScript',
  Python: 'Python',
  React: 'React',
  'REST APIs': 'API',
}

const countFor = (tag) => projects.filter((p) => p.tags.includes(tag)).length

export default function Skills({ filter, onPick }) {
  return (
    <section className="skills" id="skills">
      <div className="container">
        <p className="section-label fade-in">Skills</p>
        <h2 className="section-title fade-in">
          My <span className="handwritten">toolbox</span>
        </h2>
        <p className="section-subtitle fade-in">
          The technologies I reach for when turning ideas into reality.
        </p>
        <div className="skills-grid">
          {skillCategories.map((category) => (
            <div className="skill-category fade-in" key={category.title}>
              <div className="skill-category-icon">{category.icon}</div>
              <h3>{category.title}</h3>
              <div className="skill-list">
                {category.skills.map((skill) => {
                  const tag = skillToTag[skill]
                  const n = tag ? countFor(tag) : 0
                  if (!n) {
                    return (
                      <div className="skill-item" key={skill}>
                        <span className="skill-dot" />
                        {skill}
                      </div>
                    )
                  }
                  return (
                    <button
                      className={`skill-item skill-link ${filter === tag ? 'on' : ''}`}
                      key={skill}
                      onClick={() => onPick(tag)}
                      title={`Show ${n} project${n === 1 ? '' : 's'}`}
                    >
                      <span className="skill-dot" />
                      {skill}
                      <span className="skill-count">{n} &rarr;</span>
                    </button>
                  )
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
