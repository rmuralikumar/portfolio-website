import type { Ref } from "react";

import type { Project } from "@/data/projects";

type ProjectOverviewProps = {
  project: Project;
  titleId: string;
  heading: "h1" | "h3";
  titleRef?: Ref<HTMLHeadingElement>;
};

export default function ProjectOverview({ project, titleId, heading: Heading, titleRef }: ProjectOverviewProps) {
  return (
    <div className="nakula-project-header">
      <div className="project-title-col">
        {project.featured && <div className="project-badge-featured">FEATURED PROJECT</div>}
        <Heading className="nakula-project-title" id={titleId} ref={titleRef} tabIndex={titleRef ? -1 : undefined}>
          {project.name}
        </Heading>
        <p className="nakula-project-desc">{project.description}</p>
        <ul className="project-tech-tags" aria-label="Technologies used">
          {project.tags.map((tag) => (
            <li className="tech-tag" key={tag}>
              {tag}
            </li>
          ))}
        </ul>
      </div>

      <dl className="nakula-project-meta">
        <div className="meta-row">
          <dt className="meta-tag">(TYPE)</dt>
          <dd className="meta-val">{project.type}</dd>
        </div>
        <div className="meta-row">
          <dt className="meta-tag">(YEAR)</dt>
          <dd className="meta-val">{project.year}</dd>
        </div>
        <div className="meta-row">
          <dt className="meta-tag">(STATUS)</dt>
          <dd className="meta-val">{project.status}</dd>
        </div>
        <div className="meta-row">
          <dt className="meta-tag">(LINK)</dt>
          <dd className="meta-val">
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="live-action-link"
                aria-label={`Live demo of ${project.name} (opens in a new tab)`}
              >
                <span>Live Demo</span>
                <span className="arrow-up-right" aria-hidden="true">
                  ↗
                </span>
              </a>
            ) : (
              <span className="meta-val-muted">No public demo</span>
            )}
          </dd>
        </div>
        {project.repositoryUrl && (
          <div className="meta-row">
            <dt className="meta-tag">(SOURCE)</dt>
            <dd className="meta-val">
              <a className="live-action-link" href={project.repositoryUrl} target="_blank" rel="noopener noreferrer">
                Source on GitHub <span aria-hidden="true">↗</span>
              </a>
            </dd>
          </div>
        )}
      </dl>
    </div>
  );
}
