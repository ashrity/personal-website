export default function About() {
  return (
    <section className="about" id="about">
      <div className="container">
        <p className="section-label fade-in">About Me</p>
        <h2 className="section-title fade-in">A bit about who I am</h2>
        <div className="about-grid">
          <div className="about-text fade-in">
            <p>
              I'm Ashrit Yerukola, a software developer with a passion for creating
              engaging digital experiences. From 2D platformers in Unity to full-stack
              web applications, I enjoy exploring different areas of technology.
            </p>
            <p>
              I have experience working with JavaScript, C#, Python, and various
              frameworks and tools. I'm always eager to learn new technologies
              and take on challenges that push my skills forward.
            </p>
            <p>
              When I'm not coding, you'll find me exploring new tech, gaming,
              or working on personal projects that spark my curiosity.
            </p>
          </div>
          <div className="about-stats fade-in">
            <div className="stat-card">
              <div className="stat-number">7+</div>
              <div className="stat-label">Projects Built</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">4+</div>
              <div className="stat-label">Technologies</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">5+</div>
              <div className="stat-label">Years Coding</div>
            </div>
            <div className="stat-card">
              <div className="stat-number">&infin;</div>
              <div className="stat-label">Curiosity</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
