import Image from "next/image";
import Link from "next/link";
import { TestBadge } from "@/components/ui/bits";
import { Icon } from "@/components/ui/icons";
import { PLACE_SOON, dateParts, formatDate, formatTime } from "@/lib/dates";
import { talukaName } from "@/lib/talukas";
import type { EventItem } from "@/lib/types";
import { CalendarButton } from "./calendar_button";

/** Photo, or a saffron pattern when there is none. */
export function EventCover({ event, sizes, eager }: { event: EventItem; sizes: string; eager?: boolean }) {
  return event.cover ? (
    <Image src={event.cover} alt={`${event.title} की फोटो`} fill sizes={sizes} loading={eager ? "eager" : "lazy"} className="object-cover" />
  ) : (
    <div aria-hidden="true" className="absolute inset-0 bg-haldi bg-[radial-gradient(circle_at_center,transparent_10px,var(--color-saffron)_11px,var(--color-saffron)_12px,transparent_13px),radial-gradient(circle_at_center,var(--color-saffron)_3px,transparent_4px)] bg-size-[36px_36px]" />
  );
}

export function EventCard({ event, past }: { event: EventItem; past: boolean }) {
  const d = dateParts(event.date);
  const href = `/aayojan/${event.slug}`;
  return (
    <li className="card flex flex-col overflow-hidden">
      <div className="relative h-36">
        <EventCover event={event} sizes="(min-width: 1024px) 360px, (min-width: 640px) 50vw, 100vw" />
        <div className="absolute bottom-0 left-4 grid min-w-16 translate-y-5 rounded-xl border border-line bg-white px-3 py-1.5 text-center shadow-sm">
          <span className="font-title text-2xl font-bold leading-none text-crimson">{d.day}</span>
          <span className="text-sm font-bold leading-snug">{d.month}</span>
          <span className="text-[13px] leading-tight text-muted">{d.year}</span>
        </div>
      </div>
      <div className="flex flex-1 flex-col px-4 pb-4 pt-8">
        <h3 className="font-title text-lg">
          <Link href={href} className="hover:text-crimson">{event.title}</Link> {event.isTest && <TestBadge />}
        </h3>
        <p className="mt-1 text-[15px] text-muted">
          {formatDate(event)}{event.time && ` · ${formatTime(event.time)}`}
        </p>
        <p className="flex items-start gap-1.5 text-[15px] text-muted">
          <Icon name="pin" className="mt-1 size-4" />
          <span>{event.place ?? PLACE_SOON}{event.taluka && ` · ${talukaName(event.taluka)} तालुका`}</span>
        </p>
        <p className="mb-4 mt-2">{event.summary}</p>
        <div className="mt-auto flex flex-wrap gap-2">
          <Link href={href} className="btn btn-crimson btn-small" aria-label={`विवरण देखें: ${event.title}`}>विवरण देखें</Link>
          {past ? (
            <Link href={`${href}#photo`} className="btn btn-white btn-small">फोटो देखें</Link>
          ) : (
            <CalendarButton event={event} className="btn btn-white btn-small" />
          )}
        </div>
      </div>
    </li>
  );
}

export const eventGrid = "grid gap-5 sm:grid-cols-2 lg:grid-cols-3";
