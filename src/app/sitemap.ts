import type { MetadataRoute } from "next";

import { caseStudySlugs } from "@/data/project-case-studies";
import { projectPath } from "@/data/projects";
import { absoluteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["/", ...caseStudySlugs.map(projectPath)].map((path) => ({ url: absoluteUrl(path) }));
}
