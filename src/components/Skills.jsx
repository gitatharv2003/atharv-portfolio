import { Database, ChartNoAxesCombined, Braces, Sheet } from "lucide-react";
import Reveal from "./Reveal";

const capabilities = [
  {
    icon: Database,
    title: "Query & explore",
    tool: "SQL / PostgreSQL",
    description:
      "Joining related data, grouping results, and using aggregates to answer focused questions.",
  },
  {
    icon: ChartNoAxesCombined,
    title: "Model & visualize",
    tool: "Power BI / DAX",
    description:
      "Building interactive reports with DAX measures, clear visualizations, and thoughtful data models.",
  },
  {
    icon: Braces,
    title: "Work with data",
    tool: "Python",
    description:
      "Developing a foundation in core syntax, collections, and basic scripting for data handling.",
  },
  {
    icon: Sheet,
    title: "Organize & analyze",
    tool: "Excel / Orange",
    description:
      "Sorting, filtering, formulas, and basic charts in Excel. Exploring machine learning fundamentals with Orange.",
  },
];

export default function Skills() {
  return (
    <section
      id="skills"
      className="skills-section section"
      tabIndex={-1}
      aria-labelledby="skills-title"
    >
      <div className="shell">
        <Reveal className="section-heading">
          <div>
            <p className="eyebrow">SKILLS</p>
            <h2 id="skills-title">
              Analytical <em>toolkit.</em>
            </h2>
          </div>
          <p>Practical skills, developed through projects.</p>
        </Reveal>
        <div className="capabilities-grid">
          {capabilities.map(
            ({ icon: Icon, title, tool, description }, index) => (
              <Reveal key={title} delay={(index % 2) * 0.04}>
                <article className="capability-card">
                  <Icon size={22} strokeWidth={1.5} aria-hidden="true" />
                  <h3>{title}</h3>
                  <p className="capability-tool">{tool}</p>
                  <p className="capability-description">{description}</p>
                </article>
              </Reveal>
            ),
          )}
        </div>
        <div className="workflow-tools">
          <p>ALSO IN MY WORKFLOW</p>
          <ul>
            {["Jupyter Notebook", "VS Code", "Git", "GitHub"].map((tool) => (
              <li key={tool}>{tool}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
