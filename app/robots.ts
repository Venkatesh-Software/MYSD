import type { MetadataRoute } from "next";
import { site } from "@/config/site";

// Crawling stays allowed even in demo mode. Google must open a page to see its noindex tag,
// and WhatsApp needs access to build link previews.
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${site.url}/sitemap.xml` };
}
