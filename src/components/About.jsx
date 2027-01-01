import Reveal from "./Reveal";
import Experience from "./Experience";
import Education from "./Education";
import portrait from "../assets/atharv-portrait.webp";

export default function About() {
  return (
    <section
      id="about"
      className="section shell about-section"
      tabIndex={-1}
      aria-labelledby="about-title"
    >
      <Reveal className="about-copy">
        <div className="about-heading">
          <a
            href={portrait}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="View full portrait of Atharv Kumar Verma"
          >
            <img
              src={portrait}
              alt="Atharv Kumar Verma"
              width="720"
              height="644"
              loading="lazy"
            />
          </a>
          <div>
            <p className="eyebrow">About me</p>
            <h2 id="about-title">
              Technical roots.
              <br />
              <em>Analytical mindset.</em>
            </h2>
          </div>
        </div>
        <p>
          I'm Atharv, an entry-level data analyst with a computer science
          background. Through projects and ongoing training at Datamites, I'm
          developing practical skills in PostgreSQL, Power BI, Excel, and
          Python.
        </p>
        <p>
          Building web interfaces taught me to care about how information is
          presented. I bring that same attention to making data useful,
          readable, and easy to explore.
        </p>
        <Education />
      </Reveal>
      <Reveal className="journey-column">
        <Experience />
      </Reveal>
    </section>
  );
}
