"use client";
import { useState } from "react";
import { talukaContacts, talukaName, talukas } from "@/lib/talukas";
import type { Member, TalukaSlug } from "@/lib/types";
import { TalukaContacts } from "./member";

export function TalukaPicker({ members }: { members: Member[] }) {
  const [current, setCurrent] = useState<TalukaSlug>("omerga");
  return (
    <>
      <div className="my-4 flex flex-wrap gap-2" role="group" aria-label="तालुका चुनें">
        {talukas.map((t) => (
          <button key={t.slug} type="button" className="chip" aria-pressed={t.slug === current} onClick={() => setCurrent(t.slug)}>
            {t.name}
          </button>
        ))}
      </div>
      <div aria-live="polite">
        <TalukaContacts name={talukaName(current)} members={talukaContacts(members, current)} />
      </div>
    </>
  );
}
