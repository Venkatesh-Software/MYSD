"use client";
import Image from "next/image";
import { useRef, type KeyboardEvent } from "react";
import { Icon } from "@/components/ui/icons";
import type { Photo } from "@/lib/types";

const nav = "grid size-12 place-items-center rounded-full border border-line bg-white text-crimson hover:border-saffron";

export function PhotoStrip({ photos }: { photos: Photo[] }) {
  const rail = useRef<HTMLUListElement>(null);
  const move = (step: number) => {
    const el = rail.current;
    const card = el?.firstElementChild;
    if (!el || !card) return;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollBy({ left: step * (card.clientWidth + 12), behavior: calm ? "auto" : "smooth" });
  };
  const onKey = (e: KeyboardEvent) => {
    if (e.key !== "ArrowRight" && e.key !== "ArrowLeft") return;
    e.preventDefault();
    move(e.key === "ArrowRight" ? 1 : -1);
  };
  return (
    <div role="group" aria-label="फोटो गैलरी" onKeyDown={onKey}>
      <ul ref={rail} tabIndex={0} aria-label="फोटो, बाएं या दाएं तीर से चलाएं" className="rail relative flex snap-x snap-mandatory gap-3 overflow-x-auto rounded-card">
        {photos.map((p) => (
          <li key={p.src} className="relative aspect-4/3 w-[78%] shrink-0 snap-start overflow-hidden rounded-card border border-line sm:w-[44%] lg:w-[31%]">
            <Image src={p.src} alt={p.alt} fill sizes="(min-width: 1024px) 350px, 78vw" className="object-cover" />
          </li>
        ))}
      </ul>
      <div className="mt-4 flex justify-center gap-3">
        <button type="button" className={nav} aria-label="पिछली फोटो" onClick={() => move(-1)}><Icon name="prev" /></button>
        <button type="button" className={nav} aria-label="अगली फोटो" onClick={() => move(1)}><Icon name="next" /></button>
      </div>
    </div>
  );
}
