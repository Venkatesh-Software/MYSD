import type { EventItem } from "./types";

const esc = (s: string) =>
  s.replace(/\\/g, "\\\\").replace(/\r?\n/g, "\\n").replace(/;/g, "\\;").replace(/,/g, "\\,");

/** RFC 5545 lines may hold 75 bytes at most; Devanagari letters take 3 bytes each. */
function fold(line: string) {
  const enc = new TextEncoder();
  const out: string[] = [];
  let cur = "";
  let size = 0;
  for (const ch of line) {
    const n = enc.encode(ch).length;
    if (size + n > 74) {
      out.push(cur);
      cur = " ";
      size = 1;
    }
    cur += ch;
    size += n;
  }
  out.push(cur);
  return out.join("\r\n");
}

const compact = (iso: string) => iso.replace(/-/g, "");
const nextDay = (iso: string) => new Date(Date.parse(`${iso}T00:00:00Z`) + 86_400_000).toISOString().slice(0, 10);

export function buildIcs(e: EventItem, url: string, now = new Date()) {
  const multiDay = Boolean(e.endDate && e.endDate !== e.date);
  // A timed event without a known end gets no DTEND: we do not invent one.
  const when =
    e.time && !multiDay
      ? [`DTSTART;TZID=Asia/Kolkata:${compact(e.date)}T${e.time.replace(":", "")}00`]
      : [
          `DTSTART;VALUE=DATE:${compact(e.date)}`,
          `DTEND;VALUE=DATE:${compact(nextDay(e.endDate ?? e.date))}`,
        ];
  return (
    [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//MYSD//mysd.zenwebx.com//HI",
      "CALSCALE:GREGORIAN",
      "BEGIN:VTIMEZONE",
      "TZID:Asia/Kolkata",
      "BEGIN:STANDARD",
      "DTSTART:19700101T000000",
      "TZOFFSETFROM:+0530",
      "TZOFFSETTO:+0530",
      "TZNAME:IST",
      "END:STANDARD",
      "END:VTIMEZONE",
      "BEGIN:VEVENT",
      `UID:${e.slug}@mysd.zenwebx.com`,
      `DTSTAMP:${now.toISOString().replace(/[-:]/g, "").slice(0, 15)}Z`,
      ...when,
      `SUMMARY:${esc(e.title)}`,
      ...(e.place ? [`LOCATION:${esc(e.place)}`] : []),
      `DESCRIPTION:${esc(`${e.summary}\n${url}`)}`,
      `URL:${url}`,
      "END:VEVENT",
      "END:VCALENDAR",
    ]
      .map(fold)
      .join("\r\n") + "\r\n"
  );
}
