import { achievements } from "../data/achievements";
import SectionHeading from "../components/common/SectionHeading";
import TechIcon from "../components/common/TechIcon";

export default function Achievements() {
  return (
    <section id="achievements" className="section" aria-labelledby="achievements-title">
      <div className="container">
        <SectionHeading
          eyebrow="Achievements"
          title={
            <span id="achievements-title">
              Moments that <span className="serif-italic accent-warm">raised the bar</span>.
            </span>
          }
          description="Recognition across academics, paper presentations, hackathons and technical events."
        />

        <div className="achievement-grid">
          {achievements.map((item, index) => (
            <article
              className={`achievement-card ach-${item.accent}`}
              key={item.title}
              data-reveal
              style={{ "--delay": `${index * 70}ms` }}
            >
              <span className="achievement-icon">
                <TechIcon name={item.icon} />
              </span>
              <div>
                <h3>{item.title}</h3>
                <p className="achievement-event">{item.event}</p>
                <p className="achievement-detail">{item.detail}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
