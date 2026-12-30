import { Code2 } from "lucide-react";
import { additionalBuilds } from "../data/projects";
import Reveal from "./Reveal";

export default function AdditionalBuilds() {
  return (
    <section
      id="builds"
      className="section shell builds-section"
      aria-labelledby="builds-title"
    >
      <Reveal className="section-heading">
        <div>
          <p className="eyebrow">ADDITIONAL BUILDS</p>
          <h2 id="builds-title">Beyond data.</h2>
        </div>
        <p>A few explorations in frontend development.</p>
      </Reveal>
      <div className="builds-grid">
        {additionalBuilds.map((project) => (
          <Reveal key={project.id}>
            <article className="build-card">
              <div className="build-image">
                <img
                  src={project.image}
                  alt={`${project.title} interface preview`}
                  width={project.width}
                  height={project.height}
                  loading="lazy"
                  decoding="async"
                />
              </div>
              <div className="build-copy">
                <div className="build-heading">
                  <h3>{project.title}</h3>
                  <span>{project.tools.join(" / ")}</span>
                </div>
                <p>{project.description}</p>
                <div className="build-links">
                  <a
                    href={project.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Live demo of ${project.title}`}
                  >
                    Live demo
                  </a>
                  <a
                    href={project.source}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Source code for ${project.title}`}
                  >
                    <Code2 size={15} aria-hidden="true" />
                    Source code
                  </a>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
