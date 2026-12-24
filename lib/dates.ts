import type { EventItem } from "./types";

const MONTHS = ["जनवरी", "फरवरी", "मार्च", "अप्रैल", "मई", "जून", "जुलाई", "अगस्त", "सितंबर", "अक्टूबर", "नवंबर", "दिसंबर"];

export function dateParts(iso: string) {
  const [y, m, d] = iso.split("-").map(Number);
  return { day: String(d), month: MONTHS[(m ?? 1) - 1] ?? "", year: String(y) };
}

const formatOne = (iso: string) => {
  const p = dateParts(iso);
  return `${p.day} ${p.month} ${p.year}`;
};

export const formatDate = (e: Pick<EventItem, "date" | "endDate">) =>
  e.endDate && e.endDate !== e.date ? `${formatOne(e.date)} से ${formatOne(e.endDate)}` : formatOne(e.date);

export function formatTime(time: string) {
  const [h = 0, min = 0] = time.split(":").map(Number);
  const part = h < 4 ? "रात" : h < 12 ? "सुबह" : h < 16 ? "दोपहर" : h < 20 ? "शाम" : "रात";
  return `${part} ${h % 12 || 12}:${String(min).padStart(2, "0")} बजे`;
}

export const PLACE_SOON = "स्थान जल्द घोषित होगा";

/** Today in India as YYYY-MM-DD, whatever the server time zone. */
export const todayIST = () => new Date(Date.now() + 5.5 * 3600_000).toISOString().slice(0, 10);

export const isPast = (e: EventItem, today: string) => (e.endDate ?? e.date) < today;

/** Upcoming first (soonest on top), then past (latest on top). */
export function sortEvents(events: EventItem[], today: string) {
  const upcoming = events.filter((e) => !isPast(e, today)).sort((a, b) => a.date.localeCompare(b.date));
  const past = events.filter((e) => isPast(e, today)).sort((a, b) => b.date.localeCompare(a.date));
  return { upcoming, past };
}
