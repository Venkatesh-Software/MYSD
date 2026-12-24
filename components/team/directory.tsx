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
    <div className="wrap pb-12">
      <div className="mx-auto grid max-w-[760px] gap-3 py-4">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="नाम, शहर या पद से खोजें"
          aria-label="नाम, शहर या पद से खोजें"
          className="field rounded-full px-5"
        />
        <div className="flex flex-wrap justify-center gap-2" role="group" aria-label="टीम चुनें">
          {filters.map((f) => (
            <button key={f.key} type="button" className="chip" aria-pressed={filter === f.key} onClick={() => setFilter(f.key)}>
              {f.label}
            </button>
          ))}
        </div>
      </div>
      <div aria-live="polite">
        {sections.length === 0 && (
          <p className="rounded-card border-2 border-dashed border-saffron/60 bg-white p-5 text-center">इस खोज से कोई सदस्य नहीं मिला।</p>
        )}
        {sections.map(([title, list]) => (
          <section key={title}>
            <h2 className="mb-4 mt-7 flex items-center gap-3 text-center text-xl text-crimson before:h-px before:flex-1 before:bg-line after:h-px after:flex-1 after:bg-line">
              <span className="max-w-[80%]">{title}</span>
            </h2>
            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
              {list.map((m) => <MemberCard key={m.id} m={m} />)}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
