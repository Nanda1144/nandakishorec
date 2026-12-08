import { skillCategories, foundations } from "../data/skills";
import SectionHeading from "../components/common/SectionHeading";
import TechIcon from "../components/common/TechIcon";

const brandColors = {
  js: "#9bcbff",
  python: "#389bff",
  html: "#00c8f0",
  css: "#287bff",
  react: "#00c8f0",
  tailwind: "#389bff",
  node: "#287bff",
  postgres: "#625bee",
  mongo: "#00c8f0",
  mysql: "#389bff",
  git: "#9bcbff",
  github: "#eaf2ff",
  postman: "#389bff",
  genai: "#00c8f0",
  llm: "#9bcbff",
  prompt: "#287bff",
  nlp: "#625bee",
  speech: "#00c8f0",
  database: "#9bcbff",
  api: "#287bff",
  solidity: "#9bcbff",
  ethereum: "#625bee",
  smartcontract: "#287bff",
  web3: "#00c8f0",
  design: "#389bff",
  users: "#00c8f0",
  network: "#625bee",
  layers: "#389bff",
  target: "#287bff",
};

export default function Skills() {
  return (
    <section id="skills" className="section section--tint" aria-labelledby="skills-title">
      <div className="container">
        <SectionHeading
          eyebrow="Technical Skills"
          title={
            <span id="skills-title">
              A toolkit built for <span className="serif-italic accent-warm">shipping</span>.
            </span>
          }
          description="Languages, frameworks and tools I use to build full-stack applications and intelligent features — organized by how I actually work."
        />

        <div className="skills-grid">
          {skillCategories.map((category, index) => (
            <article
              className="skill-card"
              key={category.title}
              data-reveal
              style={{ "--delay": `${index * 60}ms` }}
            >
              <div className="skill-card-head">
                <span className="skill-card-icon">
                  <TechIcon name={category.icon} />
                </span>
                <div>
                  <h3>{category.title}</h3>
                  <p className="skill-card-caption">{category.caption}</p>
                </div>
              </div>
              <div className="skill-items">
                {category.skills.map((skill) => (
                  <span className="skill-item" key={skill.name}>
                    <TechIcon
                      name={skill.icon}
                      style={{ color: brandColors[skill.icon] || "var(--ink-2)" }}
                    />
                    {skill.name}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>

        <div className="foundations" data-reveal>
          <span className="label">Foundations</span>
          {foundations.map((item) => (
            <span className="foundation-chip" key={item}>
              {item}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
