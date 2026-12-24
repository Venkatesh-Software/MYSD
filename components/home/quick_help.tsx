"use client";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { talukas } from "@/lib/talukas";

export function QuickHelp() {
  const router = useRouter();
  const [slug, setSlug] = useState("omerga");
  const go = (e: FormEvent) => {
    e.preventDefault();
    router.push(`/sampark/taluka/${slug}`);
  };
  return (
    <form onSubmit={go} className="flex gap-2">
      <select aria-label="अपना तालुका चुनें" value={slug} onChange={(e) => setSlug(e.target.value)} className="field min-w-0 flex-1 font-bold">
        {talukas.map((t) => <option key={t.slug} value={t.slug}>{t.name}</option>)}
      </select>
      <button type="submit" className="btn btn-crimson">संपर्क देखें</button>
    </form>
  );
}
