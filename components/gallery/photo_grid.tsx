"use client";
import Image from "next/image";
import { useRef, useState, type KeyboardEvent } from "react";
import { Icon } from "@/components/ui/icons";
import type { Photo } from "@/lib/types";

const nav = "grid size-12 place-items-center rounded-full bg-white text-ink";

/** Photo grid with a lightbox. Arrow keys move, Escape closes (built into dialog). */
export function PhotoGrid({ photos }: { photos: Photo[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [index, setIndex] = useState<number | null>(null);
  const move = (step: number) => setIndex((i) => (i === null ? i : (i + step + photos.length) % photos.length));
  const onKey = (e: KeyboardEvent) => {
    if (e.key === "ArrowRight") move(1);
    if (e.key === "ArrowLeft") move(-1);
  };
  const open = index === null ? undefined : photos[index];
  return (
    <>
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4">
        {photos.map((p, i) => (
          <li key={p.src}>
            <button type="button" aria-label={`${p.alt} बड़ी करके देखें`} className="relative block aspect-4/3 w-full overflow-hidden rounded-card border border-line"
              onClick={() => { setIndex(i); dialog.current?.showModal(); }}>
              <Image src={p.src} alt={p.alt} fill sizes="(min-width: 1024px) 270px, 50vw" className="object-cover" />
            </button>
          </li>
        ))}
      </ul>
      <dialog ref={dialog} aria-label="फोटो" onKeyDown={onKey} onClose={() => setIndex(null)}
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
        className="max-h-dvh w-full max-w-[900px] bg-transparent p-3 backdrop:bg-footer/90">
        {open && (
          <figure>
            <div className="relative aspect-4/3 max-h-[75dvh] w-full">
              <Image src={open.src} alt={open.alt} fill sizes="900px" className="object-contain" />
            </div>
            <figcaption className="py-3 text-center text-white" aria-live="polite">{open.alt} ({(index ?? 0) + 1} / {photos.length})</figcaption>
            <div className="flex justify-center gap-3">
              <button type="button" className={nav} aria-label="पिछली फोटो" onClick={() => move(-1)}><Icon name="prev" /></button>
              <button type="button" className={nav} aria-label="बंद करें" onClick={() => dialog.current?.close()}><Icon name="close" /></button>
              <button type="button" className={nav} aria-label="अगली फोटो" onClick={() => move(1)}><Icon name="next" /></button>
            </div>
          </figure>
        )}
      </dialog>
    </>
  );
}
