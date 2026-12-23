import { projectHost, type Project } from "@/data/projects";

import ProjectPreview from "./ProjectPreview";

export default function ProjectFrame({ project }: { project: Project }) {
  return (
    <div className="project-frame-box">
      <div className="project-frame-inner">
        <div className="mock-browser-bar" aria-hidden="true">
          <span className="dot-ctrl dot-r" />
          <span className="dot-ctrl dot-y" />
          <span className="dot-ctrl dot-g" />
          <span className="mock-url">{projectHost(project)}</span>
        </div>
        <ProjectPreview project={project} />
      </div>
    </div>
  );
}
