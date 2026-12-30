import Reveal from "./Reveal";
import Experience from "./Experience";
import Education from "./Education";

export default function About() {
  return (
    <section
      id="about"
      className="section shell about-section"
      tabIndex={-1}
      aria-labelledby="about-title"
    >
      <Reveal className="about-copy">
        <p className="eyebrow">A LITTLE CONTEXT</p>
        <h2 id="about-title">
          Technical roots.
          <br />
          <span>Analytical mindset.</span>
        </h2>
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
