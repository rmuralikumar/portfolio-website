import type { Metadata } from "next";

import { site } from "@/data/site";

export const siteName = `${site.name} Portfolio`;
export const homeTitle = `${site.name} (${site.alternateName}) | Web & WordPress Developer`;
export const allowIndexing = process.env.VERCEL_ENV !== "preview";

export function absoluteUrl(path: string) {
  return new URL(path, site.url).href;
}

export const homeSocialImage = {
  url: absoluteUrl("/opengraph-image"),
  width: 1200,
  height: 630,
  alt: `${site.name} | ${site.role}`,
};

export function pageMetadata(
  title: string,
  description: string,
  path: string,
  image = homeSocialImage,
): Metadata {
  const url = absoluteUrl(path);

  return {
    title: { absolute: title },
    description,
    robots: { index: allowIndexing, follow: true },
    alternates: { canonical: url },
    openGraph: { type: "website", url, siteName, title, description, locale: "en_IN", images: [image] },
    twitter: { card: "summary_large_image", title, description, images: [{ url: image.url, alt: image.alt }] },
  };
}
