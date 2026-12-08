import { ArrowUpRight, Info, Sparkles } from "lucide-react";
import { projects } from "../data/projects";
import SectionHeading from "../components/common/SectionHeading";
import ProjectVisual from "../components/common/ProjectVisual";

export default function Projects() {
  return (
    <section id="projects" className="section section--tint" aria-labelledby="projects-title">
      <div className="container">
        <SectionHeading
          eyebrow="Featured Projects"
          title={
            <span id="projects-title">
              Products built for <span className="serif-italic accent-warm">real people</span>.
            </span>
          }
          description="Five applications spanning AI healthcare, career readiness, institute management, event operations and blockchain — each solving a concrete, practical problem."
        />

        <div className="project-showcase">
          {projects.map((project, index) => (
            <article
              className={`project-feature project-feature--showcase${
                index % 2 === 1 ? " is-reversed" : ""
              }`}
              style={{ "--project-accent": project.accent }}
              data-reveal
              key={project.id}
            >
              <div className="project-media">
                <span className="feature-flag">
                  <Sparkles aria-hidden="true" /> 0{index + 1} ·{" "}
                  {project.live ? "Live platform" : "Project preview"}
                </span>
                <ProjectVisual
                  variant={project.visual}
                  accent={project.accent}
                  live={project.live}
                  title={project.title}
                />
              </div>

              <div className="project-content">
                <div className="project-eyebrow">
                  <i aria-hidden="true" /> {project.eyebrow}
                </div>
                <h3 className="project-title">{project.title}</h3>
                <p className="project-tagline">{project.tagline}</p>

                <div className="project-problem">
                  <strong>Problem</strong>
                  {project.problem}
                </div>

                <p className="project-desc">{project.description}</p>

                <div className="project-metric">
                  {project.metric ? (
                    <>
                      <strong>{project.metric.value}</strong>
                      <span>{project.metric.label}</span>
                    </>
                  ) : (
                    <>
                      <strong>{project.features.length}</strong>
                      <span>core capabilities</span>
                    </>
                  )}
                </div>

                <div className="project-features">
                  {project.features.map((feature) => (
                    <span className="pill" key={feature}>
                      {feature}
                    </span>
                  ))}
                </div>

                <div className="project-contribution">
                  <strong>My contribution</strong>
                  <p>{project.contribution}</p>
                </div>

                <div className="project-tech">
                  {project.tech.map((tech) => (
                    <span className="tag" key={tech}>
                      {tech}
                    </span>
                  ))}
                </div>

                {project.live || project.github ? (
                  <div className="project-actions">
                    {project.live ? (
                      <a
                        className="btn btn--ink btn--sm"
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Visit live project <ArrowUpRight size={15} aria-hidden="true" />
                      </a>
                    ) : null}
                    {project.github ? (
                      <a
                        className="btn btn--ghost btn--sm"
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        View repository <ArrowUpRight size={15} aria-hidden="true" />
                      </a>
                    ) : null}
                  </div>
                ) : null}

                {project.note ? (
                  <p className="project-note">
                    <Info aria-hidden="true" />
                    {project.note}
                  </p>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
