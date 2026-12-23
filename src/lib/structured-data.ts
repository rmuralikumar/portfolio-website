import { education } from "@/data/content";
import { caseStudies } from "@/data/project-case-studies";
import { projectPath, projects, type Project } from "@/data/projects";
import { site } from "@/data/site";

import { absoluteUrl, siteName } from "./seo";

const person = { "@id": absoluteUrl("/#person"), "@type": "Person", name: site.name, url: site.url };
const websiteId = absoluteUrl("/#website");

function projectWork(project: Project, isDetailPage: boolean) {
  const hasCaseStudy = Boolean(caseStudies[project.slug]);
  const url = absoluteUrl(hasCaseStudy ? projectPath(project.slug) : `/#${project.slug}`);

  return {
    "@type": "CreativeWork",
    "@id": absoluteUrl(hasCaseStudy ? `${projectPath(project.slug)}#project` : `/#work-${project.slug}`),
    url,
    name: project.name,
    genre: project.type,
    description: isDetailPage ? project.description : project.summary,
    image: absoluteUrl(project.image.src),
    keywords: project.tags.join(", "),
    creator: { "@id": person["@id"] },
  };
}

export function homeStructuredData() {
  const works = projects.map((project) => projectWork(project, false));

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        ...person,
        alternateName: site.alternateName,
        jobTitle: site.jobTitles,
        description: site.profileDescription,
        sameAs: [site.github, site.linkedin],
        knowsAbout: ["Next.js", "React", "TypeScript", "JavaScript", "HTML5", "CSS3", "Tailwind CSS", "WordPress", "Elementor"],
        alumniOf: { "@type": "CollegeOrUniversity", name: education.institution },
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: site.url,
        name: siteName,
        publisher: { "@id": person["@id"] },
        inLanguage: "en",
      },
      {
        "@type": "ProfilePage",
        "@id": absoluteUrl("/#profile"),
        url: site.url,
        name: siteName,
        description: site.description,
        isPartOf: { "@id": websiteId },
        mainEntity: { "@id": person["@id"] },
        mentions: works.map((work) => ({ "@id": work["@id"] })),
      },
      ...works,
    ],
  };
}

export function projectStructuredData(project: Project) {
  const work = projectWork(project, true);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${work.url}#page`,
        url: work.url,
        name: `${project.name} | ${site.name}`,
        isPartOf: { "@id": websiteId },
        mainEntity: { "@id": work["@id"] },
      },
      work,
      person,
    ],
  };
}
