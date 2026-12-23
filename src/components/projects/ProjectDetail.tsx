"use client";

import type { RefObject } from "react";

import type { Project } from "@/data/projects";

import ProjectFrame from "./ProjectFrame";
import ProjectOverview from "./ProjectOverview";

type ProjectDetailProps = {
  project: Project;
  caseStudyHref?: string;
  position: number;
  total: number;
  previous: Project | null;
  next: Project | null;
  titleRef: RefObject<HTMLHeadingElement | null>;
  onBack: () => void;
  onStep: (project: Project) => void;
};

const pad = (value: number) => String(value).padStart(2, "0");

export default function ProjectDetail({
  project,
  caseStudyHref,
  position,
  total,
  previous,
  next,
  titleRef,
  onBack,
  onStep,
}: ProjectDetailProps) {
  const titleId = `project-title-${project.slug}`;

  return (
    <div className="project-detail is-entering">
      <div className="project-detail-topbar">
        <button type="button" className="project-nav-btn" onClick={onBack}>
          <span aria-hidden="true">←</span> Back to projects
        </button>
        <span className="project-detail-position">
          <span className="sr-only">Project </span>
          {pad(position)} / {pad(total)}
        </span>
      </div>

      {/* Keyed by project so it fades in again when stepping to another project */}
      <article key={project.slug} className="nakula-project-block is-swapping" aria-labelledby={titleId}>
        <ProjectOverview project={project} titleId={titleId} heading="h3" titleRef={titleRef} />
        <ProjectFrame project={project} />
      </article>

      <nav className="project-detail-nav" aria-label="More projects">
        <button
          type="button"
          className="project-step project-step-prev"
          disabled={!previous}
          aria-label={previous ? `Previous project: ${previous.name}` : "No previous project"}
          onClick={() => previous && onStep(previous)}
        >
          <span className="project-step-label">
            <span className="arrow" aria-hidden="true">
              ←
            </span>{" "}
            Previous
          </span>
          <span className="project-step-name">{previous ? previous.name : "Start of list"}</span>
        </button>
        <button
          type="button"
          className="project-step project-step-next"
          disabled={!next}
          aria-label={next ? `Next project: ${next.name}` : "No next project"}
          onClick={() => next && onStep(next)}
        >
          <span className="project-step-label">
            Next{" "}
            <span className="arrow" aria-hidden="true">
              →
            </span>
          </span>
          <span className="project-step-name">{next ? next.name : "End of list"}</span>
        </button>
      </nav>

      {/* Second way back for visitors who scrolled to the bottom of a long project */}
      <div className="project-detail-footer">
        {caseStudyHref && (
          <a className="project-nav-btn" href={caseStudyHref}>
            Read the {project.name} case study
          </a>
        )}
        <button type="button" className="project-nav-btn" onClick={onBack}>
          View all projects
        </button>
      </div>
    </div>
  );
}
