import Sky from './Sky'

export default function Hero({ theme, onTheme }) {
  const night = theme === 'night'
  return (
    <section className="hero" id="home">
      <Sky theme={theme} />
      <button
        className="hero-orb"
        onClick={() => onTheme()}
        aria-label={night ? 'Switch to day mode' : 'Switch to night mode'}
        title={night ? 'Bring back the day' : 'Bring on the night'}
      >
        <span className="orb-crater" />
        <span className="orb-crater" />
        <span className="orb-crater" />
      </button>
      <div className="container hero-content">
        <div className="hero-wave fade-in">&#x1F44B;</div>
        <div className="hero-greeting fade-in">
          Hey there, I'm
        </div>
        <h1 className="fade-in">
          Ashrit <span className="gradient-text">Yerukola</span>
        </h1>
        <p className="hero-description fade-in">
          I build games, break things, and occasionally make cool stuff for the web.
          Currently geeking out over{' '}
          <button className={`mode-word ${night ? '' : 'on'}`} onClick={() => onTheme('day')}>
            cloud tech by day
          </button>{' '}
          and{' '}
          <button className={`mode-word ${night ? 'on' : ''}`} onClick={() => onTheme('night')}>
            game dev by night
          </button>
          .
        </p>
        <div className="hero-actions fade-in">
          <a href="#projects" className="btn btn-primary">
            See what I've made
          </a>
          <a href="#contact" className="btn btn-secondary">
            Say hello
          </a>
        </div>
        <p className="hero-hint fade-in">
          {night ? 'Click the sky for shooting stars' : 'Click the sky to make clouds'}
        </p>
      </div>
      <div className="hero-scroll">
        <span>Scroll</span>
        <div className="scroll-line" />
      </div>
    </section>
  )
}
