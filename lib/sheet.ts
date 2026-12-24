import Papa from "papaparse";
import { parseTaluka } from "./talukas";
import type { EventItem, Member, Photo, SevaItem, Settings } from "./types";

export type Row = Record<string, string>;

const warn = (tab: string, line: number, why: string) => console.warn(`[sheet:${tab}] row ${line} skipped: ${why}`);
const yes = (v?: string) => /^(y|yes|true|1|हाँ|हां)$/i.test((v ?? "").trim());
const opt = (v?: string) => v?.trim() || undefined;
const https = (v?: string) => (/^https:\/\/\S+$/.test((v ?? "").trim()) ? v!.trim() : undefined);

/** "Name (Y/N)" style headers become plain keys: "ok_to_show_phone (Y/N)" is read as "ok_to_show_phone". */
const cleanHeader = (h: string) => h.replace(/^\uFEFF/, "").replace(/\s*\(.*\)\s*$/, "").trim();

export function parseCsv(text: string, required: string[]): Row[] {
  const { data, meta } = Papa.parse<Row>(text, { header: true, skipEmptyLines: "greedy", transformHeader: cleanHeader });
  const missing = required.filter((r) => !meta.fields?.includes(r));
  // A sheet that is not published returns an HTML page with status 200. This catches it.
  if (missing.length) throw new Error(`missing columns: ${missing.join(", ")}`);
  return data;
}

/** 10 digit Indian mobile or undefined. Accepts +91, 0, spaces and Devanagari digits. */
export function phone(v?: string): string | undefined {
  const digits = (v ?? "")
    .replace(/[०-९]/g, (d) => String(d.charCodeAt(0) - 0x966))
    .replace(/\D/g, "")
    .replace(/^(?:91|0)(?=\d{10}$)/, "");
  return /^[6-9]\d{9}$/.test(digits) ? digits : undefined;
}

/** Local file in public/, or undefined. Blocks remote and odd paths. */
function localImage(v: string | undefined, folder: string) {
  const s = (v ?? "").trim();
  if (!s) return undefined;
  const path = s.startsWith("/") ? s : `/${folder}/${s}`;
  return /^\/[\w./-]+\.(webp|jpe?g|png|svg)$/i.test(path) && !path.includes("..") ? path : undefined;
}

function isoDate(v?: string) {
  const s = (v ?? "").trim();
  const indian = /^(\d{1,2})[/.-](\d{1,2})[/.-](\d{4})$/.exec(s);
  const iso = indian ? `${indian[3]}-${indian[2]!.padStart(2, "0")}-${indian[1]!.padStart(2, "0")}` : s;
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) return undefined;
  const d = new Date(`${iso}T00:00:00Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().startsWith(iso) ? iso : undefined;
}

export function toMembers(rows: Row[]): Member[] {
  const seen = new Map<string, number>();
  return rows
    .flatMap((r, i): (Member & { rank: number })[] => {
      const line = i + 2;
      const rawName = opt(r.full_name_english) ?? opt(r.name_marathi_optional);
      if (!rawName) return []; // an unfilled post is normal, not an error
      const post = opt(r.post);
      const section = opt(r.section);
      if (!post || !section) return warn("members", line, "post or section is empty"), [];
      const taluka = parseTaluka(r.taluka ?? "");
      if (opt(r.taluka) && !taluka) return warn("members", line, "taluka not recognised"), [];
      const group = /तालुका माहेश्वरी युवा संगठन/.test(section) ? "taluka" : "district";
      if (group === "taluka" && !taluka) return warn("members", line, "taluka team row without taluka"), [];

      const base = rawName.toLowerCase().replace(/[^\p{L}\p{M}\p{N}]+/gu, "_");
      const n = (seen.get(base) ?? 0) + 1;
      seen.set(base, n);

      // Privacy: without consent the number stops here and is never sent to a page.
      const showPhone = yes(r.ok_to_show_phone);
      const mobile = showPhone ? phone(r.mobile_10_digit) : undefined;
      if (showPhone && opt(r.mobile_10_digit) && !mobile)
        console.warn(`[sheet:members] row ${line}: mobile is not a valid 10 digit number, shown without it`);
      const sameWhatsApp = !/^(n|no)$/i.test((r.whatsapp_same_number ?? "").trim());
      const whatsapp = showPhone ? phone(r.whatsapp) ?? (sameWhatsApp ? undefined : "") : undefined;

      const prefix = opt(r.prefix);
      return [{
        id: n > 1 ? `${base}_${n}` : base,
        name: prefix ? `${prefix} ${rawName}` : rawName,
        post, section, group, taluka, town: opt(r.town), mobile, whatsapp, showPhone,
        photo: localImage(r.photo_file_name, "members"),
        isTest: yes(r.is_test) || undefined,
        order: Number(opt(r.sr)) || line,
        rank: Number(opt(r.section_order)) || 999,
      }];
    })
    .sort((a, b) => a.rank - b.rank || a.order - b.order)
    .map(({ rank: _rank, ...m }) => m);
}

export function toEvents(rows: Row[]): EventItem[] {
  const seen = new Set<string>();
  return rows.flatMap((r, i): EventItem[] => {
    const line = i + 2;
    const title = opt(r.title);
    if (!title) return [];
    const slug = (r.slug ?? "").trim().toLowerCase();
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) return warn("events", line, "slug must be English letters, digits and hyphens"), [];
    if (seen.has(slug)) return warn("events", line, "slug is used twice"), [];
    const date = isoDate(r.date);
    if (!date) return warn("events", line, "date must be YYYY-MM-DD or DD/MM/YYYY"), [];
    const place = opt(r.place);
    if (!place) return warn("events", line, "place is empty"), [];
    const endDate = isoDate(r.endDate);
    if (endDate && endDate < date) return warn("events", line, "endDate is before date"), [];
    const t = /^([01]?\d|2[0-3]):([0-5]\d)$/.exec((r.time ?? "").trim());
    if (opt(r.time) && !t) console.warn(`[sheet:events] row ${line}: time must be 24 hour HH:MM, shown without it`);
    seen.add(slug);
    return [{
      slug, title, date, endDate, place,
      time: t ? `${t[1]!.padStart(2, "0")}:${t[2]}` : undefined,
      taluka: parseTaluka(r.taluka ?? ""),
      summary: opt(r.summary) ?? "",
      description: opt(r.description),
      cover: localImage(r.cover, "gallery"),
      mapUrl: https(r.mapUrl),
      contactIds: opt(r.contactIds)?.split(/[;,\s]+/).filter(Boolean),
      isTest: yes(r.isTest) || undefined,
    }];
  });
}

export const toSeva = (rows: Row[]): SevaItem[] =>
  rows
    .flatMap((r, i): SevaItem[] => {
      const title = opt(r.title);
      if (!title) return [];
      return [{
        id: opt(r.id) ?? `seva_${i + 1}`, title, line: opt(r.line) ?? "", icon: opt(r.icon) ?? "heart",
        order: Number(opt(r.order)) || i + 1, isTest: yes(r.isTest) || undefined,
      }];
    })
    .sort((a, b) => a.order - b.order);

export const toGallery = (rows: Row[]): Photo[] =>
  rows.flatMap((r, i): Photo[] => {
    if (!opt(r.src)) return [];
    const src = localImage(r.src, "gallery");
    if (!src) return warn("gallery", i + 2, "src must be an image file in public/gallery"), [];
    return [{ src, alt: opt(r.alt) ?? "संगठन के आयोजन की फोटो", eventSlug: opt(r.eventSlug), isTest: yes(r.isTest) || undefined }];
  });

/** Settings tab has two columns: key, value. */
export function toSettings(rows: Row[], fallback: Settings): Settings {
  const s: Row = Object.fromEntries(rows.map((r) => [(r.key ?? "").trim(), r.value ?? ""]));
  return {
    helplineWhatsApp: phone(s.helplineWhatsApp) ?? null,
    helplineCall: phone(s.helplineCall) ?? null,
    whatsappChannel: https(s.whatsappChannel),
    instagram: https(s.instagram),
    facebook: https(s.facebook),
    adhyakshMessage: opt(s.adhyakshMessage),
    adhyakshName: opt(s.adhyakshName),
    adhyakshPhoto: localImage(s.adhyakshPhoto, "members"),
    aboutText: opt(s.aboutText),
    termLabel: opt(s.termLabel) ?? fallback.termLabel,
    termConfirmed: yes(s.termConfirmed),
  };
}
