import { ArrowUpRight } from "lucide-react";
import { profile } from "../data/profile";
import { publication } from "../data/publications";
import SectionHeading from "../components/common/SectionHeading";
import TechIcon from "../components/common/TechIcon";

export default function About() {
  return (
    <section id="about" className="section section--tint" aria-labelledby="about-title">
      <div className="container">
        <div className="about-grid">
          <div className="about-sticky">
            <SectionHeading
              eyebrow="About"
              title={
                <span id="about-title">
                  Engineering with <span className="serif-italic accent-warm">intent</span>.
                </span>
              }
            />

            <blockquote className="about-quote" data-reveal style={{ "--delay": "80ms" }}>
              {profile.about.quote}
            </blockquote>

            <div className="about-current" data-reveal style={{ "--delay": "160ms" }}>
              <span className="label">Currently</span>
              <ul>
                <li>Pursuing B.Tech in CSE (Artificial Intelligence) at Aditya College of Engineering.</li>
                <li>Building full-stack products for freelance clients while shipping personal projects.</li>
                <li>Exploring generative AI, LLM workflows, smart contracts and practical Web3 applications.</li>
              </ul>
            </div>

            <div className="about-availability" data-reveal style={{ "--delay": "200ms" }}>
              <span className="status-dot" aria-hidden="true" />
              <p>{profile.availability}</p>
            </div>

            <a
              className="about-research"
              href={publication.doiUrl}
              target="_blank"
              rel="noopener noreferrer"
              data-reveal
              style={{ "--delay": "240ms" }}
            >
              <span className="about-research-label">
                Academic Research Paper Published
                <ArrowUpRight aria-hidden="true" />
              </span>
              <strong>{publication.title}</strong>
              <span className="about-research-meta">
                {publication.journal} · {publication.year} · DOI {publication.doi}
              </span>
            </a>
          </div>

          <div className="about-body">
            <p className="about-lead" data-reveal>
              {profile.about.intro}
            </p>
            {profile.about.body.map((paragraph, index) => (
              <p key={paragraph} data-reveal style={{ "--delay": `${60 + index * 50}ms` }}>
                {paragraph}
              </p>
            ))}

            <div className="focus-grid" data-reveal>
              {profile.about.focusAreas.map((area) => (
                <article className="focus-card" key={area.title}>
                  <span className="focus-icon">
                    <TechIcon name={area.icon} />
                  </span>
                  <h4>{area.title}</h4>
                  <p>{area.body}</p>
                  <ul>
                    {area.points.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>

            <span className="label about-pillars-label">How I work</span>
            <div className="about-pillars">
              {profile.about.pillars.map((pillar, index) => (
                <article
                  className="pillar"
                  key={pillar.title}
                  data-reveal
                  style={{ "--delay": `${index * 70}ms` }}
                >
                  <span className="pillar-icon">
                    <TechIcon name={pillar.icon} />
                  </span>
                  <h4>{pillar.title}</h4>
                  <p>{pillar.body}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
