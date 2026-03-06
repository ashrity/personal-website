const projects = [
  {
    title: 'Pixel Ninja',
    description:
      'A 2D platformer game built with Unity featuring pixel art visuals, smooth controls, and engaging level design.',
    tags: ['C#', 'Unity', 'Game Dev'],
    github: 'https://github.com/ashrity/Unity-2D-Platformer---Pixel-Ninja',
    icon: '\u{1F3AE}',
  },
  {
    title: '3D Car Racing',
    description:
      'A 3D car racing game developed in Unity with realistic physics, track design, and immersive gameplay mechanics.',
    tags: ['C#', 'Unity', '3D'],
    github: 'https://github.com/ashrity/Unity-Car-Game',
    icon: '\u{1F3CE}\uFE0F',
  },
  {
    title: 'Autoverse',
    description:
      'A JavaScript-based project exploring creative concepts and interactive web experiences.',
    tags: ['JavaScript', 'Web'],
    github: 'https://github.com/ashrity/autoverse',
    icon: '\u{1F680}',
  },
  {
    title: 'Ashletics',
    description:
      'A web application built with JavaScript, designed around athletics and fitness tracking concepts.',
    tags: ['JavaScript', 'Web App'],
    github: 'https://github.com/ashrity/Ashletics',
    icon: '\u{1F3C3}',
  },
  {
    title: 'Weather App',
    description:
      'A mobile weather application that provides real-time weather data with a clean, intuitive interface.',
    tags: ['JavaScript', 'Mobile', 'API'],
    github: 'https://github.com/ashrity/Mobile-Weather-App',
    icon: '\u{26C5}',
  },
  {
    title: 'Tic Tac Toe',
    description:
      'A classic Tic Tac Toe game with a polished UI, built as a JavaScript project showcasing front-end fundamentals.',
    tags: ['JavaScript', 'Game'],
    github: 'https://github.com/ashrity/TicTacToeProject_AshritYerukola',
    icon: '\u{274E}',
  },
  {
    title: 'Car Dealership System',
    description:
      'A management system for car dealerships, handling inventory, transactions, and customer data.',
    tags: ['Software Design'],
    github: 'https://github.com/ashrity/CarDealershipSystem',
    icon: '\u{1F697}',
  },
]

export default function Projects() {
  return (
    <section className="projects" id="projects">
      <div className="container">
        <p className="section-label fade-in">Projects</p>
        <h2 className="section-title fade-in">Things I've built</h2>
        <p className="section-subtitle fade-in">
          A collection of projects spanning game development, web applications,
          and software systems.
        </p>
        <div className="projects-grid">
          {projects.map((project) => (
            <div className="project-card fade-in" key={project.title}>
              <div className="project-header">
                <div className="project-icon">{project.icon}</div>
                <div className="project-links">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    title="View on GitHub"
                  >
                    &#x2197;
                  </a>
                </div>
              </div>
              <h3>{project.title}</h3>
              <p>{project.description}</p>
              <div className="project-tags">
                {project.tags.map((tag) => (
                  <span className="tag" key={tag}>{tag}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
