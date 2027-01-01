import {
  Database,
  BookOpen,
  Users,
  ShoppingBag,
  ScanLine,
  Code2,
  FileText,
} from "lucide-react";
import { analyticsProjects, supportingProject } from "../data/projects";
import Reveal from "./Reveal";
import SalesSnapshot from "./SalesSnapshot";

function CaseStudy({ project, label = "Read case study" }) {
  return (
    <details className="case-study">
      <summary>
        {label}
        <span className="sr-only">: {project.title}</span>
        <span className="disclosure-icon" aria-hidden="true">
          +
        </span>
      </summary>
      <div className="case-study-content">
        {project.id === "sales-analysis" && <SalesSnapshot />}
        {project.details.map(({ heading, body }) => (
          <div key={heading}>
            <h4>{heading}</h4>
            <p>{body}</p>
          </div>
        ))}
      </div>
    </details>
  );
}

function DashboardVisual({ project }) {
  return (
    <div className="dashboard-visual">
      <a
        className="dashboard-preview"
        href={project.image}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`View full dashboard: ${project.title}`}
      >
        <img
          src={project.image}
          alt={project.imageAlt}
          width={project.imageWidth}
          height={project.imageHeight}
          loading="lazy"
          decoding="async"
        />
        <span className="dashboard-preview-caption">
          View full dashboard<span aria-hidden="true">+</span>
        </span>
      </a>
    </div>
  );
}

function ProjectLinks({ project }) {
  return (
    <div className="project-links" aria-label={`${project.title} resources`}>
      {project.source && (
        <a
          className="project-source"
          href={project.source}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`View source for ${project.title}`}
        >
          <Code2 size={15} aria-hidden="true" />
          View source
        </a>
      )}
      {project.artifact && (
        <a
          className="project-artifact"
          href={project.artifact.href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${project.artifact.label} for ${project.title}`}
        >
          <FileText size={15} aria-hidden="true" />
          {project.artifact.label}
        </a>
      )}
    </div>
  );
}

function SchemaVisual() {
  const tables = [
    { title: "Books", icon: BookOpen, text: "Catalog, genres & authors" },
    { title: "Customers", icon: Users, text: "Customer records" },
    { title: "Orders", icon: ShoppingBag, text: "Sales & order records" },
  ];
  return (
    <div className="project-visual sql-visual">
      <div className="visual-topline">
        <span>CONNECTED BY DESIGN</span>
        <Database size={18} aria-hidden="true" />
      </div>
      <div
        className="schema-diagram"
        role="img"
        aria-label="Conceptual relationship diagram of the three linked PostgreSQL tables: Books, Customers, and Orders."
      >
        <svg
          className="schema-connectors"
          preserveAspectRatio="none"
          viewBox="0 0 400 230"
          aria-hidden="true"
        >
          <path d="M100 100V143H200V164M300 100V143H200" />
          <circle cx="100" cy="100" r="3" />
          <circle cx="300" cy="100" r="3" />
          <circle cx="200" cy="164" r="3" />
        </svg>
        {tables.map(({ title, icon: Icon, text }) => (
          <div
            className={`schema-table table-${title.toLowerCase()}`}
            key={title}
          >
            <div>
              <Icon size={16} aria-hidden="true" />
              <strong>{title}</strong>
            </div>
            <p>{text}</p>
          </div>
        ))}
      </div>
      <div className="sql-visual-footer">
        <strong>
          3<span>linked tables</span>
        </strong>
        <span className="schema-divider" />
        <strong>
          20<span>SQL queries</span>
        </strong>
      </div>
      <p className="visual-note">Conceptual relationship view</p>
    </div>
  );
}

export default function Projects() {
  return (
    <section
      id="projects"
      className="section shell"
      tabIndex={-1}
      aria-labelledby="projects-title"
    >
      <Reveal className="section-heading">
        <div>
          <p className="eyebrow">ANALYTICS</p>
          <h2 id="projects-title">
            Selected <em>work.</em>
          </h2>
        </div>
        <p>From business dashboards to relational analysis.</p>
      </Reveal>
      <div className="analytics-projects">
        {analyticsProjects.map((project) => (
          <Reveal key={project.id}>
            <article className="project-card" id={project.id}>
              {project.visual === "schema" ? (
                <SchemaVisual />
              ) : (
                <DashboardVisual project={project} />
              )}
              <div className="project-copy">
                <p className="meta-label">{project.category}</p>
                <h3>{project.title}</h3>
                <p className="project-description">{project.summary}</p>
                <ul className="tag-list" aria-label={`${project.title} tools`}>
                  {project.tools.map((tool) => (
                    <li key={tool}>{tool}</li>
                  ))}
                </ul>
                <p className="project-role">{project.role}</p>
                <ProjectLinks project={project} />
                <CaseStudy project={project} />
              </div>
            </article>
          </Reveal>
        ))}
      </div>
      <Reveal>
        <article className="supporting-project">
          <div className="supporting-icon">
            <ScanLine size={28} aria-hidden="true" />
          </div>
          <div className="supporting-content">
            <div className="supporting-heading">
              <h3>{supportingProject.title}</h3>
              <span className="small-tag">{supportingProject.role}</span>
            </div>
            <p>{supportingProject.summary}</p>
            <CaseStudy project={supportingProject} label="Read contribution" />
          </div>
        </article>
      </Reveal>
    </section>
  );
}
