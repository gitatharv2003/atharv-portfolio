import { ArrowUpRight, Code2 } from "lucide-react";
import { additionalBuilds } from "../data/projects";
import Reveal from "./Reveal";

export default function AdditionalBuilds() {
  return (
    <section
      id="builds"
      className="section shell builds-section"
      tabIndex={-1}
      aria-labelledby="builds-title"
    >
      <Reveal className="section-heading">
        <div>
          <p className="eyebrow">Web apps</p>
          <h2 id="builds-title">
            Beyond <em>data.</em>
          </h2>
        </div>
        <p>Two React apps for film and photography.</p>
      </Reveal>
      <div className="builds-grid">
        {additionalBuilds.map((project) => (
          <Reveal key={project.id}>
            <article className="build-card" id={project.id}>
              <div className="build-screenshots">
                {project.screenshots.map((shot) => (
                  <a
                    key={shot.device}
                    className="build-image"
                    style={{ flex: shot.width / shot.height }}
                    href={shot.image}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View full ${project.title} ${shot.device} screenshot`}
                  >
                    <img
                      src={shot.image}
                      alt={shot.alt}
                      width={shot.width}
                      height={shot.height}
                      loading="lazy"
                      decoding="async"
                    />
                  </a>
                ))}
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
                    <ArrowUpRight size={16} aria-hidden="true" />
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
