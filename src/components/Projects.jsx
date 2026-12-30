import { Database, BookOpen, Users, ShoppingBag, ScanLine } from "lucide-react";
import {
  analyticsProjects,
  salesInsights,
  supportingProject,
} from "../data/projects";
import Reveal from "./Reveal";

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

function SalesVisual() {
  return (
    <div
      className="project-visual sales-visual"
      aria-label="Online Store accounted for 40 percent of sales. Camping was the leading category at 28.7 percent."
    >
      <div className="visual-topline">
        <span>CHANNEL SPOTLIGHT</span>
        <span className="visual-chip">Power BI</span>
      </div>
      <div
        className="channel-donut"
        style={{ "--share": `${salesInsights.onlineStoreShare}%` }}
      >
        <div>
          <strong>
            {salesInsights.onlineStoreShare}
            <span>%</span>
          </strong>
          <p>share of sales</p>
        </div>
      </div>
      <p className="channel-name">
        <span aria-hidden="true" />
        Online Store
      </p>
      <div className="sales-visual-footer">
        <div>
          <span>Leading category</span>
          <strong>
            {salesInsights.leadingCategory}{" "}
            <small>{salesInsights.categoryShare}</small>
          </strong>
        </div>
        <div>
          <span>Leading revenue countries</span>
          <strong>{salesInsights.leadingCountries.join(" · ")}</strong>
        </div>
      </div>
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
          <h2 id="projects-title">Selected work.</h2>
        </div>
        <p>From business dashboards to relational analysis.</p>
      </Reveal>
      <div className="analytics-projects">
        {analyticsProjects.map((project, index) => (
          <Reveal key={project.id}>
            <article className="project-card" id={project.id}>
              {index === 0 ? <SalesVisual /> : <SchemaVisual />}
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
