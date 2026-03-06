export default function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="container">
        <p className="section-label fade-in">Contact</p>
        <h2 className="section-title fade-in">Let's connect</h2>
        <p className="section-subtitle fade-in">
          Interested in working together or just want to say hello?
          Feel free to reach out through any of the platforms below.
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
      </div>
    </section>
  )
}
