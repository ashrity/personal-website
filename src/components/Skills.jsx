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

export default function Skills() {
  return (
    <section className="skills" id="skills">
      <div className="container">
        <p className="section-label fade-in">Skills</p>
        <h2 className="section-title fade-in">Technologies I work with</h2>
        <p className="section-subtitle fade-in">
          Here are the tools and technologies I use to bring ideas to life.
        </p>
        <div className="skills-grid">
          {skillCategories.map((category) => (
            <div className="skill-category fade-in" key={category.title}>
              <div className="skill-category-icon">{category.icon}</div>
              <h3>{category.title}</h3>
              <div className="skill-list">
                {category.skills.map((skill) => (
                  <div className="skill-item" key={skill}>
                    <span className="skill-dot" />
                    {skill}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
