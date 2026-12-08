import { useState } from "react";
import { ArrowUpRight, ChevronDown, FileText } from "lucide-react";
import ProjectVisual from "./ProjectVisual";

export default function ProjectCard({ project, index = 0 }) {
  const [expanded, setExpanded] = useState(false);
  const detailsId = `project-${project.id}-details`;

  return (
    <article
      className={`project-card ${expanded ? "is-expanded" : ""}`.trim()}
      data-reveal
      style={{ "--delay": `${index * 80}ms` }}
    >
      <div className="project-media">
        <ProjectVisual
          variant={project.visual}
          accent={project.accent}
          live={project.live}
          title={project.title}
        />
      </div>

      <div className="project-card-body">
        <div className="project-eyebrow">
          <i aria-hidden="true" /> {project.eyebrow}
        </div>
        <h3 className="project-title">{project.title}</h3>
        <p className="project-tagline">{project.tagline}</p>
        <p className="project-desc">{project.description}</p>

        {expanded ? (
          <div className="project-extra" id={detailsId}>
            <div className="project-problem">
              <strong>Problem</strong>
              {project.problem}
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
            {project.publication ? (
              <a
                className="expand-btn"
                href={`https://doi.org/${project.publication}`}
                target="_blank"
                rel="noopener noreferrer"
              >
                <FileText size={14} aria-hidden="true" /> Published research · {project.publication}
              </a>
            ) : null}
          </div>
        ) : null}

        <div className="project-tech">
          {project.tech.map((tech) => (
            <span className="tag" key={tech}>
              {tech}
            </span>
          ))}
        </div>

        <div className="project-actions">
          <a
            className="btn btn--ink btn--sm"
            href={project.live}
            target="_blank"
            rel="noopener noreferrer"
          >
            Live demo <ArrowUpRight size={15} aria-hidden="true" />
          </a>
          <button
            type="button"
            className="expand-btn"
            aria-expanded={expanded}
            aria-controls={detailsId}
            onClick={() => setExpanded((value) => !value)}
          >
            {expanded ? "Less" : "Details"}
            <ChevronDown size={14} aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
}
