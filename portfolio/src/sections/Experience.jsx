import { experience } from "../data/experience";
import SectionHeading from "../components/common/SectionHeading";
import TechIcon from "../components/common/TechIcon";

const typeIcon = {
  Freelance: "zap",
  Training: "graduation",
  Internship: "briefcase",
  Blockchain: "blocks",
};

export default function Experience() {
  return (
    <section id="experience" className="section" aria-labelledby="experience-title">
      <div className="container">
        <SectionHeading
          eyebrow="Career & Experience"
          title={
            <span id="experience-title">
              Real work, <span className="serif-italic accent-warm">real constraints</span>.
            </span>
          }
          description="Freelance delivery, structured training and internships — each one sharpened a different part of how I build software."
        />

        <div className="exp-timeline">
          {experience.map((item, index) => (
            <div
              className={`exp-item ${item.current ? "is-current" : ""}`.trim()}
              key={`${item.role}-${item.company}`}
              data-reveal
              style={{ "--delay": `${index * 70}ms` }}
            >
              <span className="exp-dot" aria-hidden="true">
                <TechIcon name={typeIcon[item.type] || "briefcase"} />
              </span>
              <article className="exp-card">
                <div className="exp-head">
                  <span className={`exp-type exp-type--${item.type.toLowerCase()}`}>
                    {item.current ? <span className="status-dot" aria-hidden="true" /> : null}
                    {item.type}
                  </span>
                  <span className="exp-period">{item.period}</span>
                </div>
                <h3 className="exp-role">{item.role}</h3>
                <p className="exp-company">{item.company}</p>
                <p className="exp-summary">{item.summary}</p>
                <ul className="exp-points">
                  {item.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <div className="exp-stack">
                  {item.stack.map((tech) => (
                    <span className="tag" key={tech}>
                      {tech}
                    </span>
                  ))}
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
