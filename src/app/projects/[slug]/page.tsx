import Link from "next/link";
import { notFound } from "next/navigation";

import SiteFooter from "@/components/layout/SiteFooter";
import SiteHeader from "@/components/layout/SiteHeader";
import ProjectFrame from "@/components/projects/ProjectFrame";
import ProjectOverview from "@/components/projects/ProjectOverview";
import JsonLd from "@/components/seo/JsonLd";
import { caseStudies, caseStudySlugs } from "@/data/project-case-studies";
import { projectPath, projects } from "@/data/projects";
import { site } from "@/data/site";
import { absoluteUrl, pageMetadata } from "@/lib/seo";
import { projectStructuredData } from "@/lib/structured-data";

type PageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return caseStudySlugs.map((slug) => ({ slug }));
}

async function getCaseStudy(params: PageProps["params"]) {
  const { slug } = await params;
  const project = projects.find((entry) => entry.slug === slug);
  const study = caseStudies[slug];

  if (!project || !study) notFound();
  return { project, study };
}

export async function generateMetadata({ params }: PageProps) {
  const { project } = await getCaseStudy(params);

  return pageMetadata(
    `${project.name} — ${project.type} | ${site.name}`,
    project.description,
    projectPath(project.slug),
    {
      url: absoluteUrl(project.image.src),
      alt: project.imageAlt,
      width: project.image.width,
      height: project.image.height,
    },
  );
}

export default async function ProjectPage({ params }: PageProps) {
  const { project, study } = await getCaseStudy(params);

  return (
    <>
      <SiteHeader homePath="/" />
      <main id="main-content" tabIndex={-1} className="section project-case-study">
        <div className="container">
          <nav aria-label="Project navigation" className="project-detail-topbar">
            <Link href="/#projects" className="project-nav-btn" prefetch={false}>← All projects</Link>
          </nav>
          <article className="nakula-project-block" aria-labelledby="project-heading">
            <p className="section-subtitle">Portfolio project by {site.name}</p>
            <ProjectOverview project={project} titleId="project-heading" heading="h1" />
            <ProjectFrame project={project} />
            <section aria-labelledby="project-purpose">
              <h2 className="about-heading" id="project-purpose">Project purpose</h2>
              <p>{study.purpose}</p>
            </section>
            <section aria-labelledby="project-features">
              <h2 className="about-heading" id="project-features">Key features</h2>
              <ul>{study.features.map((feature) => <li key={feature}>{feature}</li>)}</ul>
            </section>
            <section aria-labelledby="project-implementation">
              <h2 className="about-heading" id="project-implementation">Implementation</h2>
              <p>{study.implementation}</p>
            </section>
          </article>
        </div>
      </main>
      <SiteFooter homePath="/" />
      <JsonLd data={projectStructuredData(project)} />
    </>
  );
}
