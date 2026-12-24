import "server-only";
import { cache } from "react";
import { seedEvents } from "@/data/events";
import { seedGallery } from "@/data/gallery";
import { seedMembers } from "@/data/members";
import { seedSettings } from "@/data/settings";
import { seedSeva } from "@/data/seva";
import { parseCsv, toEvents, toGallery, toMembers, toSettings, toSeva, type Row } from "./sheet";
import type { SiteData } from "./types";

async function load<T>(env: string, required: string[], parse: (rows: Row[]) => T, seed: T): Promise<T> {
  const url = process.env[env];
  if (!url) return seed;
  try {
    const res = await fetch(url, { next: { revalidate: 3600 } });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return parse(parseCsv(await res.text(), required));
  } catch (err) {
    console.error(`[sheet] ${env} failed: ${err instanceof Error ? err.message : "unknown error"}`);
    // On the live site an error here makes Next.js keep the last good page. Falling back to
    // the seeds instead would swap real contact numbers for TEST rows during a Google outage.
    if (process.env.NODE_ENV === "production" && process.env.NEXT_PHASE !== "phase-production-build") throw err;
    return seed;
  }
}

/** All content for the site, read once per render. */
export const getData = cache(async (): Promise<SiteData> => {
  const [members, events, seva, gallery, settings] = await Promise.all([
    load("SHEET_MEMBERS_CSV", ["full_name_english", "post", "section", "taluka", "ok_to_show_phone"], toMembers, seedMembers),
    load("SHEET_EVENTS_CSV", ["slug", "title", "date", "place"], toEvents, seedEvents),
    load("SHEET_SEVA_CSV", ["title", "line"], toSeva, seedSeva),
    load("SHEET_GALLERY_CSV", ["src"], toGallery, seedGallery),
    load("SHEET_SETTINGS_CSV", ["key", "value"], (r) => toSettings(r, seedSettings), seedSettings),
  ]);
  const hasTest = !settings.termConfirmed || [members, events, seva, gallery].some((list) => list.some((x) => x.isTest));
  return { members, events, seva, gallery, settings, hasTest };
});
