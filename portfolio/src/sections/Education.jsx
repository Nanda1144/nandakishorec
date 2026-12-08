import { education } from "../data/education";
import SectionHeading from "../components/common/SectionHeading";
import TechIcon from "../components/common/TechIcon";

export default function Education() {
  return (
    <section id="education" className="section" aria-labelledby="education-title">
      <div className="container">
        <SectionHeading
          eyebrow="Education"
          title={
            <span id="education-title">
              An academic path with <span className="serif-italic accent-warm">consistency</span>.
            </span>
          }
          description="A steady record of academic performance across school, intermediate and a B.Tech specialization in Artificial Intelligence."
          center
        />

        <div className="edu-timeline">
          {education.map((item, index) => (
            <div
              className="edu-item"
              key={item.degree}
              data-reveal
              style={{ "--delay": `${index * 90}ms` }}
            >
              <span className="edu-dot" aria-hidden="true">
                <TechIcon name={item.icon} />
              </span>
              <article className="edu-card">
                <div>
                  <span className="edu-status">
                    <i aria-hidden="true" /> {item.status}
                  </span>
                  <h3>{item.degree}</h3>
                  <p className="edu-inst">{item.institution}</p>
                  <p className="edu-period">{item.period}</p>
                  <p className="edu-detail">{item.detail}</p>
                </div>
                <div className="edu-score">
                  <strong>{item.score}</strong>
                  <span>{item.scoreLabel}</span>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
