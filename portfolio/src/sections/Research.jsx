import { researchInterests, researchNote } from "../data/research";
import SectionHeading from "../components/common/SectionHeading";
import TechIcon from "../components/common/TechIcon";

export default function Research() {
  return (
    <section id="research" className="section" aria-labelledby="research-title">
      <div className="container">
        <SectionHeading
          eyebrow="Research & Technical Interests"
          title={
            <span id="research-title">
              Questions I want to <span className="serif-italic accent-warm">keep exploring</span>.
            </span>
          }
          description="Areas of active study across artificial intelligence, full-stack architecture and the systems that connect them."
        />

        <div className="research-layout">
          <aside className="research-aside">
            <div className="research-figure" data-reveal>
              <span className="figure-label">Guiding principle</span>
              <p>
                “Apply AI where it genuinely improves a workflow — and use simpler engineering
                everywhere else.”
              </p>
              <p className="fine">
                My interests sit at the intersection of applied AI and production software: models
                are only useful when the system around them is reliable.
              </p>
            </div>
          </aside>

          <div>
            <div className="research-grid">
              {researchInterests.map((interest, index) => (
                <article
                  className="research-card"
                  key={interest.title}
                  data-reveal
                  style={{ "--delay": `${(index % 4) * 60}ms` }}
                >
                  <div className="research-card-head">
                    <span className="research-icon">
                      <TechIcon name={interest.icon} />
                    </span>
                    <span className="research-index">{String(index + 1).padStart(2, "0")}</span>
                  </div>
                  <h3>{interest.title}</h3>
                  <p>{interest.body}</p>
                </article>
              ))}
            </div>
            <p className="research-note" data-reveal>
              {researchNote}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
