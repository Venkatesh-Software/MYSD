"use client";
import { useMemo, useState } from "react";
import { talukaName } from "@/lib/talukas";
import type { Member } from "@/lib/types";
import { MemberCard } from "./member";

const filters = [
  { key: "all", label: "सभी" },
  { key: "district", label: "जिला टीम" },
  { key: "taluka", label: "तालुका टीम" },
] as const;

export function TeamDirectory({ members }: { members: Member[] }) {
  const [filter, setFilter] = useState<(typeof filters)[number]["key"]>("all");
  const [query, setQuery] = useState("");

  const sections = useMemo(() => {
    // NFC makes क़ and ड़ match however the phone keyboard typed them.
    const words = query.normalize("NFC").toLowerCase().split(/\s+/).filter(Boolean);
    const map = new Map<string, Member[]>();
    for (const m of members) {
      if (filter !== "all" && m.group !== filter) continue;
      const text = [m.name, m.post, m.town, m.taluka, talukaName(m.taluka)].join(" ").normalize("NFC").toLowerCase();
      if (!words.every((w) => text.includes(w))) continue;
      map.set(m.section, [...(map.get(m.section) ?? []), m]);
    }
    return [...map];
  }, [members, filter, query]);

  return (
    <div className="wrap pb-16">
      <div className="flex flex-col gap-3 border-y border-line py-4 md:flex-row md:items-center md:justify-between">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="नाम, शहर या पद से खोजें"
          aria-label="नाम, शहर या पद से खोजें"
          className="field md:max-w-sm"
        />
        <div className="flex flex-wrap gap-2" role="group" aria-label="टीम चुनें">
          {filters.map((f) => (
            <button key={f.key} type="button" className="chip" aria-pressed={filter === f.key} onClick={() => setFilter(f.key)}>
              {f.label}
            </button>
          ))}
        </div>
      </div>
      <div aria-live="polite">
        {sections.length === 0 && <p className="mt-8 rounded-card border border-line bg-white p-5 text-muted">इस खोज से कोई सदस्य नहीं मिला।</p>}
        {sections.map(([title, list]) => (
          <section key={title} className="mt-10">
            <h2 className="mb-4 font-title text-[21px] font-normal text-footer">{title}</h2>
            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
              {list.map((m) => <MemberCard key={m.id} m={m} />)}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
