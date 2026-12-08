import { leadership } from "../data/leadership";
import SectionHeading from "../components/common/SectionHeading";
import TechIcon from "../components/common/TechIcon";

export default function Leadership() {
  return (
    <section id="leadership" className="section" aria-labelledby="leadership-title">
      <div className="container">
        <SectionHeading
          eyebrow="Leadership & Activities"
          title={
            <span id="leadership-title">
              Showing up for the <span className="serif-italic accent-warm">community</span>.
            </span>
          }
          description="Coordination, representation and participation across hackathons and student technical initiatives."
        />

        <div className="leadership-grid">
          {leadership.map((item, index) => (
            <article
              className="leadership-card"
              key={item.role}
              data-reveal
              style={{ "--delay": `${index * 70}ms` }}
            >
              <span className="leadership-icon" aria-hidden="true">
                <TechIcon name={item.icon} />
              </span>
              <div>
                <span className="leadership-tag">{item.tag}</span>
                <h3>{item.role}</h3>
                <p className="leadership-org">{item.org}</p>
                <p>{item.detail}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
