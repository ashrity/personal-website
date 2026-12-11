import { projects, allTags } from '../data/projects'
import Tilt from './Tilt'

export default function Projects({ filter, onFilter }) {
  const shown = filter ? projects.filter((p) => p.tags.includes(filter)) : projects

  return (
    <section className="projects" id="projects">
      <div className="container">
        <p className="section-label fade-in">Projects</p>
        <h2 className="section-title fade-in">
          Stuff I've <span className="handwritten">actually built</span>
        </h2>
        <p className="section-subtitle fade-in">
          From games to web apps — here's a look at what happens when I get an idea
          and can't let it go.
        </p>
        <div className="filters fade-in" role="group" aria-label="Filter projects by tag">
          <button className={`chip ${!filter ? 'on' : ''}`} aria-pressed={!filter} onClick={() => onFilter(null)}>
            All <span className="chip-count">{projects.length}</span>
          </button>
          {allTags.map((tag) => (
            <button
              key={tag}
              className={`chip ${filter === tag ? 'on' : ''}`}
              aria-pressed={filter === tag}
              onClick={() => onFilter(filter === tag ? null : tag)}
            >
              {tag}
            </button>
          ))}
        </div>
        <div className="projects-grid" key={filter || 'all'}>
          {shown.map((project, i) => (
            <Tilt
              className={`project-card ${project.image ? 'featured' : ''}`}
              key={project.title}
              style={{ '--i': i }}
              max={project.image ? 4 : 7}
            >
              {project.image && (
                <div className="project-shot">
                  <img
                    src={project.image}
                    alt={`Screenshot of ${project.title}`}
                    width="1280"
                    height="800"
                    loading="lazy"
                  />
                </div>
              )}
              <div className="project-header">
                <div className="project-icon">{project.icon}</div>
                <span className="project-no">{String(projects.indexOf(project) + 1).padStart(2, '0')}</span>
                <div className="project-links">
                  {project.live && (
                    <a
                      href={project.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="project-live"
                    >
                      <span className="live-dot" /> Live
                    </a>
                  )}
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="View on GitHub"
                    aria-label={`View ${project.title} on GitHub`}
                    className="project-open"
                  >
                    &#x2197;
                  </a>
                </div>
              </div>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="project-tags">
                {project.tags.map((tag) => (
                  <button
                    className={`tag ${filter === tag ? 'on' : ''}`}
                    key={tag}
                    onClick={() => onFilter(filter === tag ? null : tag)}
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </Tilt>
          ))}
        </div>
      </div>
    </section>
  )
}
