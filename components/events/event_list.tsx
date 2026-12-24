"use client";
import { useState } from "react";
import { talukas } from "@/lib/talukas";
import type { EventItem, TalukaSlug } from "@/lib/types";
import { EventCard, eventGrid } from "./event_card";

const filters = [
  { key: "all", label: "सभी" },
  { key: "upcoming", label: "आगामी" },
  { key: "past", label: "पिछले" },
] as const;

export function EventList({ upcoming, past }: { upcoming: EventItem[]; past: EventItem[] }) {
  const [when, setWhen] = useState<(typeof filters)[number]["key"]>("all");
  const [taluka, setTaluka] = useState<TalukaSlug | "all">("all");
  const list = [
    ...(when === "past" ? [] : upcoming.map((e) => ({ e, isPast: false }))),
    ...(when === "upcoming" ? [] : past.map((e) => ({ e, isPast: true }))),
  ].filter(({ e }) => taluka === "all" || e.taluka === taluka);

  return (
    <>
      <div className="flex flex-wrap gap-2" role="group" aria-label="समय के अनुसार चुनें">
        {filters.map((f) => (
          <button key={f.key} type="button" className="chip" aria-pressed={when === f.key} onClick={() => setWhen(f.key)}>{f.label}</button>
        ))}
      </div>
      <div className="mb-6 mt-3 flex flex-wrap gap-2" role="group" aria-label="तालुका के अनुसार चुनें">
        {[{ slug: "all" as const, name: "सभी तालुके" }, ...talukas].map((t) => (
          <button key={t.slug} type="button" className="chip" aria-pressed={taluka === t.slug} onClick={() => setTaluka(t.slug)}>{t.name}</button>
        ))}
      </div>
      <h2 className="sr-only">आयोजन सूची</h2>
      <div aria-live="polite">
        {list.length ? (
          <ul className={eventGrid}>{list.map(({ e, isPast }) => <EventCard key={e.slug} event={e} past={isPast} />)}</ul>
        ) : (
          <p className="rounded-card border-2 border-dashed border-saffron/60 bg-white p-5">
            {when === "past" ? "अभी कोई पिछला आयोजन नहीं है" : "नए आयोजन जल्द घोषित होंगे"}
          </p>
        )}
      </div>
    </>
  );
}
