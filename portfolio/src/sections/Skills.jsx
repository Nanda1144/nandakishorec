import { skillCategories, foundations } from "../data/skills";
import SectionHeading from "../components/common/SectionHeading";
import TechIcon from "../components/common/TechIcon";

const brandColors = {
  js: "#75bfff",
  python: "#287bff",
  html: "#00a6d6",
  css: "#287bff",
  react: "#00a6d6",
  tailwind: "#287bff",
  node: "#287bff",
  postgres: "#343c9c",
  mongo: "#00a6d6",
  mysql: "#287bff",
  git: "#75bfff",
  github: "#eaf2ff",
  postman: "#287bff",
  genai: "#00a6d6",
  llm: "#75bfff",
  prompt: "#287bff",
  nlp: "#343c9c",
  speech: "#00a6d6",
  database: "#75bfff",
  api: "#287bff",
  solidity: "#75bfff",
  ethereum: "#343c9c",
  smartcontract: "#287bff",
  web3: "#00a6d6",
  design: "#287bff",
  users: "#00a6d6",
  network: "#343c9c",
  layers: "#287bff",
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
