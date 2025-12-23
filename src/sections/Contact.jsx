import Section from "../components/Section"
import "../styling/Contact.css"

function Contact() {
  return (
    <Section id="contact" title="Contact Me">
      <p>I'm open to collaboration, learning opportunities, and meaningful discussions around software development.</p>
      <div className="contact-icons">
        <a
          href="mailto:reddyjsukumar@gmail.com"
          aria-label="Email"
        >
          <svg viewBox="0 0 24 24">
            <path d="M2 4h20v16H2V4zm10 7L4 6v12h16V6l-8 5z" />
          </svg>
        </a>

        <a
          href="https://github.com/sukumarreddyj"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="GitHub"
        >
          <svg viewBox="0 0 24 24">
            <path d="M12 2C6.5 2 2 6.6 2 12.2c0 4.4 2.9 8.2 6.9 9.5.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.2-3.4-1.2-.4-1.1-1-1.4-1-1.4-.8-.6.1-.6.1-.6.9.1 1.4.9 1.4.9.8 1.4 2.1 1 2.6.8.1-.6.3-1 .6-1.2-2.2-.3-4.5-1.1-4.5-5 0-1.1.4-2 1-2.7-.1-.2-.4-1.3.1-2.6 0 0 .8-.3 2.7 1a9 9 0 0 1 5 0c1.9-1.3 2.7-1 2.7-1 .5 1.3.2 2.4.1 2.6.6.7 1 1.6 1 2.7 0 3.9-2.3 4.7-4.5 5 .3.3.6.8.6 1.7v2.5c0 .3.2.6.7.5A10 10 0 0 0 22 12.2C22 6.6 17.5 2 12 2z" />
          </svg>
        </a>

        <a
          href="https://www.linkedin.com/in/j-sukumar-reddy/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="LinkedIn"
        >
          <svg viewBox="0 0 24 24">
            <path d="M4 3a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm1 6H3v12h2V9zm6 0H9v12h2v-6.2c0-3.5 4-3.8 4 0V21h2v-6.7c0-5.2-6-5-8-2.4V9z" />
          </svg>
        </a>
      </div>
    </Section>
  )
}

export default Contact
