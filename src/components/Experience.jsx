const journey = [
  {
    title: "Data Analytics Training",
    organization: "Datamites",
    date: "Ongoing",
    type: "Industry-oriented training",
    description:
      "Developing practical skills in Python, SQL, and data analysis at Marathahalli, Bangalore.",
  },
  {
    title: "Cyber Security Intern",
    organization: "Internselite",
    date: "Sep – Nov 2024",
    type: "Internship",
    description:
      "Practiced analytical problem-solving and structured debugging through security scenarios.",
  },
  {
    title: "Cyber Job Simulation",
    organization: "Deloitte Australia",
    date: "Sep – Nov 2024",
    type: "Simulation participant",
    description:
      "Completed analysis and problem-solving tasks, with a focus on system workflows and documentation.",
  },
];

export default function Experience() {
  return (
    <div id="experience" className="journey">
      <p className="meta-label">LEARNING THROUGH DOING</p>
      <h3>The journey so far.</h3>
      <ol className="timeline">
        {journey.map((item) => (
          <li key={item.title}>
            <div className="timeline-topline">
              <span>{item.organization}</span>
              <span>{item.date}</span>
            </div>
            <h4>{item.title}</h4>
            <p className="timeline-type">{item.type}</p>
            <p>{item.description}</p>
          </li>
        ))}
      </ol>
      <p className="journey-note">
        Always learning. Always asking better questions.
      </p>
    </div>
  );
}
