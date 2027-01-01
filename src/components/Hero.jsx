import { m, useReducedMotion } from "framer-motion";
import { ArrowDownRight, Download, MapPin } from "lucide-react";
import { SiPostgresql, SiPython } from "react-icons/si";
import { PiMicrosoftExcelLogoFill } from "react-icons/pi";
import portrait from "../assets/atharv.webp";
import riverfront from "../assets/varanasi-dusk.webp";

const ease = [0.22, 1, 0.36, 1];

function PowerBIIcon() {
  return (
    <svg viewBox="0 0 26 26" fill="currentColor" aria-hidden="true">
      <rect x="2" y="12" width="7" height="13" rx="1.5" />
      <rect x="10" y="6" width="7" height="19" rx="1.5" opacity=".86" />
      <rect x="18" y="1" width="7" height="24" rx="1.5" opacity=".7" />
    </svg>
  );
}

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
      <div className="hero-scene">
        <img
          className="hero-landscape"
          src={riverfront}
          alt=""
          width="1860"
          height="846"
          fetchPriority="high"
        />
        <div className="shell hero-grid">
          <m.div
            className="hero-copy"
            {...entrance}
            transition={{ duration: reducedMotion ? 0 : 0.65, ease }}
          >
            <a href="#about" className="hero-identity">
              <img src={portrait} alt="" width="72" height="72" />
              <p>
                Atharv Kumar Verma <span>Data Analyst</span>
              </p>
            </a>
            <h1 id="hero-title">
              Turning data
              <br />
              into <em>decisions.</em>
            </h1>
            <p className="hero-description">
              I build dashboards and analyze sales, hiring, and customer trends
              with SQL, Power BI, and Python.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">
                Explore projects
                <ArrowDownRight size={18} aria-hidden="true" />
              </a>
              <a
                className="button button-secondary"
                href={`${import.meta.env.BASE_URL}resume.pdf`}
                download="Atharv_Kumar_Verma_Resume.pdf"
              >
                <Download size={16} aria-hidden="true" />
                Download resume
              </a>
            </div>
          </m.div>
          <p className="hero-location">
            <MapPin size={15} aria-hidden="true" />
            Varanasi, India
          </p>
        </div>
      </div>
      <m.div
        className="shell toolkit-strip"
        {...entrance}
        transition={{
          duration: reducedMotion ? 0 : 0.55,
          delay: reducedMotion ? 0 : 0.1,
          ease,
        }}
      >
        <p className="meta-label">Core toolkit</p>
        <ul aria-label="Core data analysis tools">
          <li>
            <SiPython aria-hidden="true" />
            Python
          </li>
          <li>
            <SiPostgresql aria-hidden="true" />
            PostgreSQL
          </li>
          <li>
            <PowerBIIcon />
            Power BI
          </li>
          <li>
            <PiMicrosoftExcelLogoFill aria-hidden="true" />
            Excel
          </li>
        </ul>
      </m.div>
    </section>
  );
}
