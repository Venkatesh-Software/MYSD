"use client";
import { useRouter } from "next/navigation";
import { useEffect, useId, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { Icon } from "@/components/ui/icons";
import { talukas } from "@/lib/talukas";

const LIST_HEIGHT = 372;

/** Taluka dropdown plus button. Nothing is preselected; pressing the button without a choice marks the box red. */
export function QuickHelp() {
  const router = useRouter();
  const id = useId();
  const box = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const [picked, setPicked] = useState<number | null>(null);
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);
  const [error, setError] = useState(false);
  const [place, setPlace] = useState({ up: false, height: LIST_HEIGHT });

  useEffect(() => {
    if (!open) return;
    const outside = (e: PointerEvent) => !box.current?.contains(e.target as Node) && setOpen(false);
    document.addEventListener("pointerdown", outside);
    return () => document.removeEventListener("pointerdown", outside);
  }, [open]);

  useEffect(() => {
    if (open) document.getElementById(`${id}-${active}`)?.scrollIntoView({ block: "nearest" });
  }, [open, active, id]);

  const show = () => {
    const r = trigger.current!.getBoundingClientRect();
    // Room left after the sticky header and, on phones, the bottom bar.
    const below = window.innerHeight - r.bottom - (window.innerWidth < 820 ? 88 : 16);
    const above = r.top - 80;
    const up = below < LIST_HEIGHT && above > below;
    setPlace({ up, height: Math.max(148, Math.min(LIST_HEIGHT, up ? above : below)) });
    setActive(picked ?? 0);
    setOpen(true);
  };
  const choose = (i: number) => {
    setPicked(i);
    setError(false);
    setOpen(false);
    trigger.current?.focus();
  };
  const onKey = (e: KeyboardEvent) => {
    const last = talukas.length - 1;
    if (e.key === "Tab") return setOpen(false);
    if (!open) {
      if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
      e.preventDefault();
      return show();
    }
    const moves: Record<string, () => void> = {
      ArrowDown: () => setActive(Math.min(last, active + 1)),
      ArrowUp: () => setActive(Math.max(0, active - 1)),
      Home: () => setActive(0),
      End: () => setActive(last),
      Enter: () => choose(active),
      " ": () => choose(active),
      Escape: () => setOpen(false),
    };
    const move = moves[e.key];
    if (!move) return;
    e.preventDefault();
    move();
  };
  const submit = (e: FormEvent) => {
    e.preventDefault();
    const taluka = picked === null ? undefined : talukas[picked];
    if (taluka) return router.push(`/sampark/taluka/${taluka.slug}`);
    setOpen(false);
    setError(true);
    trigger.current?.focus();
  };

  return (
    <form onSubmit={submit} className="flex items-start gap-3">
      <div ref={box} className="relative min-w-0 flex-1 lg:w-64 lg:flex-none">
        <button
          ref={trigger}
          type="button"
          role="combobox"
          aria-label="अपना तालुका चुनें"
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-controls={`${id}-list`}
          aria-activedescendant={open ? `${id}-${active}` : undefined}
          aria-invalid={error}
          aria-describedby={error ? `${id}-error` : undefined}
          onClick={() => (open ? setOpen(false) : show())}
          onKeyDown={onKey}
          className={`flex h-[52px] w-full items-center justify-between gap-2 rounded-btn border bg-white pl-4 pr-3 text-left font-bold leading-none ${
            error ? "border-crimson ring-2 ring-crimson" : open ? "border-saffron ring-2 ring-saffron" : "border-muted hover:border-saffron"
          }`}
        >
          <span className={`truncate pb-1.5 pt-2.5 ${picked === null ? "text-muted" : "text-ink"}`}>
            {picked === null ? "अपना तालुका चुनें" : talukas[picked]?.name}
          </span>
          <Icon name="down" className={`size-5 text-crimson transition-transform ${open ? "rotate-180" : ""}`} />
        </button>
        {error && (
          <p id={`${id}-error`} role="alert" className={`mt-1.5 text-sm font-bold leading-snug text-crimson lg:absolute lg:left-0 lg:top-full lg:mt-1 lg:whitespace-nowrap ${open ? "invisible" : ""}`}>
            पहले यहाँ अपना तालुका चुनें
          </p>
        )}
        <ul
          id={`${id}-list`}
          role="listbox"
          aria-label="तालुके"
          hidden={!open}
          style={{ maxHeight: place.height }}
          className={`absolute inset-x-0 z-10 overflow-y-auto overscroll-contain rounded-card border border-line bg-white p-2 shadow-lg shadow-footer/15 ${
            place.up ? "bottom-full mb-2" : "top-[60px]"
          }`}
        >
          {talukas.map((t, i) => (
            <li
              key={t.slug}
              id={`${id}-${i}`}
              role="option"
              aria-selected={i === picked}
              onClick={() => choose(i)}
              onPointerMove={() => setActive(i)}
              className={`flex min-h-11 cursor-pointer items-center justify-between rounded-xl px-3 pt-1 font-bold ${i === active ? "bg-haldi" : ""} ${i === picked ? "text-crimson" : ""}`}
            >
              {t.name}
              {i === picked && <Icon name="check" />}
            </li>
          ))}
        </ul>
      </div>
      <button type="submit" className="btn btn-crimson h-[52px] shrink-0">संपर्क देखें</button>
    </form>
  );
}
