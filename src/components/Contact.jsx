import { Mail, MapPin, Phone } from "lucide-react";
import Reveal from "./Reveal";

export default function Contact() {
  return (
    <section
      id="contact"
      className="contact-section shell"
      tabIndex={-1}
      aria-labelledby="contact-title"
    >
      <Reveal className="contact-card">
        <div>
          <p className="eyebrow">GET IN TOUCH</p>
          <h2 id="contact-title">
            Let's talk about
            <br />
            <span>what's next.</span>
          </h2>
        </div>
        <div className="contact-copy">
          <p>
            I'm looking for an entry-level data analyst opportunity where I can
            contribute and keep learning.
          </p>
          <a
            className="contact-email button button-primary"
            href="mailto:atharvkumar182@gmail.com"
          >
            <Mail size={16} aria-hidden="true" />
            Get in touch
          </a>
          <p className="contact-address">atharvkumar182@gmail.com</p>
          <div className="contact-meta">
            <a href="tel:+917310483130">
              <Phone size={14} aria-hidden="true" />
              +91 7310483130
            </a>
            <span>
              <MapPin size={14} aria-hidden="true" />
              Varanasi, India · Open to relocate
            </span>
          </div>
          <a
            className="contact-linkedin"
            href="https://www.linkedin.com/in/atharv-kumar-verma"
            target="_blank"
            rel="noopener noreferrer"
          >
            Connect on LinkedIn
          </a>
        </div>
      </Reveal>
    </section>
  );
}
