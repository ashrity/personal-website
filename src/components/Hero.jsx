export default function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-bg">
        <div className="hero-glow hero-glow-1" />
        <div className="hero-glow hero-glow-2" />
      </div>
      <div className="container hero-content">
        <div className="hero-greeting fade-in">
          <span className="line" />
          Hello, I'm
        </div>
        <h1 className="fade-in">
          Ashrit <span className="gradient-text">Yerukola</span>
        </h1>
        <p className="hero-description fade-in">
          A developer passionate about building games, web applications,
          and creative software. I love bringing ideas to life through code.
        </p>
        <div className="hero-actions fade-in">
          <a href="#projects" className="btn btn-primary">
            View My Work
          </a>
          <a href="#contact" className="btn btn-secondary">
            Get In Touch
          </a>
        </div>
      </div>
      <div className="hero-scroll">
        <span>Scroll</span>
        <div className="scroll-line" />
      </div>
    </section>
  )
}
