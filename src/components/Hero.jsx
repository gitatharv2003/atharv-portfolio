import { m, useReducedMotion } from "framer-motion";
import { FileText, MapPin } from "lucide-react";
import SalesSnapshot from "./SalesSnapshot";

const ease = [0.22, 1, 0.36, 1];

export default function Hero() {
  const reducedMotion = useReducedMotion();
  const entrance = {
    initial: reducedMotion ? false : { opacity: 0, y: 12 },
    animate: { opacity: 1, y: 0 },
  };

  return (
    <section
      id="top"
      className="hero"
      tabIndex={-1}
      aria-labelledby="hero-title"
    >
      <div className="shell hero-grid">
        <m.div
          className="hero-copy"
          {...entrance}
          transition={{ duration: reducedMotion ? 0 : 0.65, ease }}
        >
          <p className="hero-name">
            ATHARV KUMAR VERMA <span>DATA ANALYST</span>
          </p>
          <h1 id="hero-title">
            Turning data
            <br />
            into clearer
            <br />
            <span>decisions.</span>
          </h1>
          <p className="hero-description">
            I explore data, build dashboards, and make findings easier to
            understand.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="#projects">
              Explore projects
            </a>
            <a
              className="button button-secondary"
              href={`${import.meta.env.BASE_URL}resume.pdf`}
              download="Atharv_Kumar_Verma_Resume.pdf"
            >
              <FileText size={16} aria-hidden="true" />
              Download resume
            </a>
          </div>
          <p className="hero-location">
            <MapPin size={14} aria-hidden="true" />
            Varanasi, India <span aria-hidden="true">/</span> Open to relocate
          </p>
        </m.div>
        <m.div
          className="hero-dashboard"
          {...entrance}
          transition={{
            duration: reducedMotion ? 0 : 0.65,
            delay: reducedMotion ? 0 : 0.06,
            ease,
          }}
        >
          <SalesSnapshot />
        </m.div>
      </div>
      <div className="shell toolkit-strip">
        <p>WORKING WITH</p>
        <ul aria-label="Core data analysis tools">
          {["Python", "PostgreSQL", "Power BI", "Excel"].map((tool) => (
            <li key={tool}>{tool}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}
