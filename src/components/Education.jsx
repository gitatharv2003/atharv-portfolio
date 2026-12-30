import { GraduationCap } from "lucide-react";

export default function Education() {
  return (
    <div id="education" className="education">
      <GraduationCap size={23} strokeWidth={1.5} aria-hidden="true" />
      <div>
        <p className="meta-label">THE FOUNDATION · 2022–2026</p>
        <h3>B.Tech, Computer Science Engineering</h3>
        <p>Dr. A.P.J. Abdul Kalam Technical University</p>
        <p className="education-subjects">
          Data structures · OOP · DBMS · Networks · Operating systems
        </p>
      </div>
    </div>
  );
}
