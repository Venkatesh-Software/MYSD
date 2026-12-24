import type { Metadata } from "next";
import { site } from "@/config/site";

const image = { url: "/opengraph-image", width: 1200, height: 630, alt: site.name };

export function pageMeta(title: string | null, description: string, path: string): Metadata {
  const full = title ? `${title} | ${site.name}` : `${site.name} | ${site.shortName}`;
  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: path },
    openGraph: { type: "website", locale: "hi_IN", siteName: site.name, title: full, description, url: path, images: [image] },
    twitter: { card: "summary_large_image", title: full, description, images: [image.url] },
  };
}
