import Image from "next/image";
import Link from "next/link";
import { PLACE_SOON, dateParts, formatDate, formatTime } from "@/lib/dates";
import type { EventItem } from "@/lib/types";
import { CalendarButton } from "./calendar_button";

export const EventCover = ({ event, sizes, eager }: { event: EventItem & { cover: string }; sizes: string; eager?: boolean }) => (
  <Image src={event.cover} alt={`${event.title} की फोटो`} fill sizes={sizes} loading={eager ? "eager" : "lazy"} className="object-cover" />
);

export const hasCover = (e: EventItem): e is EventItem & { cover: string } => Boolean(e.cover);

/** Sample rows need no badge here: their titles already start with "TEST:". */
export function EventCard({ event, past }: { event: EventItem; past: boolean }) {
  const d = dateParts(event.date);
  const href = `/aayojan/${event.slug}`;
  return (
    <li className="card flex flex-col overflow-hidden">
      {hasCover(event) && (
        <div className="relative aspect-16/9">
          <EventCover event={event} sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw" />
        </div>
      )}
      <div className="flex flex-1 flex-col p-6 pb-4">
        <div className="flex items-center gap-3">
          <span className="font-title text-[40px] font-medium leading-none text-crimson">{d.day}</span>
          <span className="text-sm leading-snug text-muted"><span className="block text-[15px] text-ink">{d.month}</span>{d.year}</span>
        </div>
        <h3 className="mt-4 text-lg leading-snug">
          <Link href={href} className="hover:text-crimson">{event.title}</Link>
        </h3>
        <p className="mt-1.5 text-[15px] leading-relaxed text-muted">
          {event.place ?? PLACE_SOON}
          {event.time && <> · {formatTime(event.time)}</>}
          {event.endDate && event.endDate !== event.date && <> · {formatDate(event)}</>}
        </p>
        <p className="mb-5 mt-3 text-[15px]">{event.summary}</p>
        <div className="mt-auto flex flex-wrap items-center justify-between gap-x-4 border-t border-line pt-2">
          <Link href={href} className="text-link" aria-label={`विवरण देखें: ${event.title}`}>विवरण देखें</Link>
          {past ? (
            <Link href={`${href}#photo`} className="text-link text-ink!">फोटो देखें</Link>
          ) : (
            <CalendarButton event={event} className="text-link text-ink!" />
          )}
        </div>
      </div>
    </li>
  );
}

export const eventGrid = "grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-5";
