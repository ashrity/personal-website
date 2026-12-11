export default function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="container">
        <p className="section-label fade-in">Contact</p>
        <h2 className="section-title fade-in">
          Let's <span className="handwritten">chat</span>
        </h2>
        <p className="section-subtitle fade-in">
          Whether you've got a project idea, a question, or just want to talk tech —
          I'm always down to connect.
        </p>
        <div className="contact-links fade-in">
          <a
            href="https://github.com/ashrity"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-link"
          >
            GitHub
          </a>
          <a href="mailto:your.email@example.com" className="contact-link">
            Email
          </a>
          <a
            href="https://linkedin.com/in/"
            target="_blank"
            rel="noopener noreferrer"
            className="contact-link"
          >
            LinkedIn
          </a>
        </div>
        <p className="contact-note fade-in">
          I promise I don't bite. Usually respond within a day or two!
        </p>
      </div>
    </section>
  )
}
