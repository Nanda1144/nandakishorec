import { Info } from "lucide-react";
import { certifications, training } from "../data/certifications";
import SectionHeading from "../components/common/SectionHeading";
import TechIcon from "../components/common/TechIcon";

function CertCard({ item }) {
  return (
    <article className="cert-card" data-reveal>
      <div className="cert-top">
        <span className="cert-seal" aria-hidden="true">
          <TechIcon name={item.icon} />
        </span>
        <span className="cert-type">{item.type}</span>
      </div>
      <h4>{item.title}</h4>
      <p className="cert-issuer">{item.issuer}</p>
      {item.date ? <span className="cert-date">{item.date}</span> : null}
    </article>
  );
}

function CertGroup({ title, caption, items, count }) {
  return (
    <div className="cert-group">
      <div className="cert-group-head" data-reveal>
        <div>
          <h3>{title}</h3>
          <p>{caption}</p>
        </div>
        <span className="cert-count">
          {String(count).padStart(2, "0")} credentials
        </span>
      </div>
      <div className="cert-grid">
        {items.map((item) => (
          <CertCard item={item} key={item.title} />
        ))}
      </div>
    </div>
  );
}

export default function Certifications() {
  return (
    <section
      id="certifications"
      className="section section--tint"
      aria-labelledby="certifications-title"
    >
      <div className="container">
        <SectionHeading
          eyebrow="Certifications & Training"
          title={
            <span id="certifications-title">
              Structured learning, <span className="serif-italic accent-warm">documented</span>.
            </span>
          }
          description="Certifications and training programs completed across web development, cloud, Python, JavaScript, applied AI and speech/language APIs."
        />

        <div className="cert-groups">
          <CertGroup
            title="Certifications"
            caption="Completed certification programs and badges."
            items={certifications}
            count={certifications.length}
          />
          <CertGroup
            title="Training"
            caption="Structured training in generative AI and prompting."
            items={training}
            count={training.length}
          />
        </div>

        <p className="cert-note" data-reveal>
          <Info aria-hidden="true" />
          Credential verification links are included only where a verified public URL is available.
        </p>
      </div>
    </section>
  );
}
