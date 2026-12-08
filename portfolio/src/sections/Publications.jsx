import { ArrowUpRight, BookOpen } from "lucide-react";
import { publication } from "../data/publications";
import SectionHeading from "../components/common/SectionHeading";

export default function Publications() {
  return (
    <section id="publications" className="section section--tint" aria-labelledby="publications-title">
      <div className="container">
        <SectionHeading
          eyebrow="Publication"
          title={
            <span id="publications-title">
              Research, <span className="serif-italic accent-warm">written down</span>.
            </span>
          }
          description="A coauthored paper documenting the architecture behind a centralized, multi-role institute management platform."
        />

        <article className="pub-card" data-reveal>
          <div className="pub-inner">
            <div className="pub-meta">
              <p className="journal">{publication.journal}</p>
              <div className="pub-year">
                {publication.year}
                <span>Publication year</span>
              </div>
              <div className="pub-doi">
                <span className="label">DOI</span>
                <code>{publication.doi}</code>
              </div>
              <span className="pub-role">
                <BookOpen size={13} aria-hidden="true" /> {publication.role}
              </span>
            </div>

            <div className="pub-main">
              <h3 className="pub-title">{publication.title}</h3>
              <p className="pub-abstract">{publication.abstract}</p>

              <span className="pub-section-label">Technical contribution</span>
              <div className="pub-contributions">
                {publication.contributions.map((item) => (
                  <span className="pill" key={item}>
                    {item}
                  </span>
                ))}
              </div>

              <span className="pub-section-label">Technology</span>
              <div className="pub-tech">
                {publication.technology.map((item) => (
                  <span className="tag" key={item}>
                    {item}
                  </span>
                ))}
              </div>

              <div className="pub-actions">
                <a
                  className="btn btn--ink btn--sm"
                  href={publication.doiUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  View publication <ArrowUpRight size={15} aria-hidden="true" />
                </a>
                <span className="pill">IJSET · {publication.year}</span>
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
