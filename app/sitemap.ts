import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { getData } from "@/lib/data";
import { talukas } from "@/lib/talukas";

export const revalidate = 3600;

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { events } = await getData();
  return [
    "", "/aayojan", "/gallery", "/sangathan", "/judiye", "/sampark", "/sampark/team",
    ...talukas.map((t) => `/sampark/taluka/${t.slug}`),
    ...events.filter((e) => !e.isTest).map((e) => `/aayojan/${e.slug}`),
  ].map((path) => ({ url: site.url + path }));
}
