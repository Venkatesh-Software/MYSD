import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CalendarButton } from "@/components/events/calendar_button";
import { EventCover, hasCover } from "@/components/events/event_card";
import { PhotoGrid } from "@/components/gallery/photo_grid";
import { ContactCard, contactGrid } from "@/components/team/member";
import { Empty, JsonLd, ShareButtons } from "@/components/ui/bits";
import { Icon } from "@/components/ui/icons";
import { site } from "@/config/site";
import { getData } from "@/lib/data";
import { PLACE_SOON, formatDate, formatTime, isPast, todayIST } from "@/lib/dates";
import { pageMeta } from "@/lib/meta";
import { talukaName } from "@/lib/talukas";

type Props = { params: Promise<{ slug: string }> };

export async function generateStaticParams() {
  return (await getData()).events.map(({ slug }) => ({ slug }));
}

const find = async (params: Props["params"]) => {
  const { slug } = await params;
  const data = await getData();
  return { ...data, event: data.events.find((e) => e.slug === slug) };
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { event } = await find(params);
  return event ? pageMeta(event.title, `${formatDate(event)}, ${event.place ?? PLACE_SOON}। ${event.summary}`, `/aayojan/${event.slug}`) : {};
}

export default async function EventPage({ params }: Props) {
  const { event, members, gallery } = await find(params);
  if (!event) notFound();
  const past = isPast(event, todayIST());
  const contacts = (event.contactIds ?? []).flatMap((id) => members.find((m) => m.id === id) ?? []);
  const photos = gallery.filter((p) => p.eventSlug === event.slug);
  const path = `/aayojan/${event.slug}`;
  const multiDay = event.endDate && event.endDate !== event.date;
  const rows = [
    { icon: "calendar", label: "तारीख", value: formatDate(event) },
    ...(event.time ? [{ icon: "clock", label: "समय", value: formatTime(event.time) }] : []),
    { icon: "pin", label: "स्थान", value: event.place ?? PLACE_SOON },
    ...(event.taluka ? [{ icon: "team", label: "आयोजक", value: `${talukaName(event.taluka)} तालुका` }] : []),
  ];
  return (
    <>
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "Event", name: event.title,
        startDate: event.time ? `${event.date}T${event.time}:00+05:30` : event.date,
        ...(multiDay ? { endDate: event.endDate } : {}),
        description: event.description ?? event.summary, url: site.url + path,
        image: site.url + (event.cover ?? "/opengraph-image"),
        eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
        eventStatus: "https://schema.org/EventScheduled",
        location: { "@type": "Place", name: event.place ?? "Dharashiv district", address: { "@type": "PostalAddress", addressLocality: talukaName(event.taluka) || event.place || "Dharashiv", addressRegion: "Maharashtra", addressCountry: "IN" } },
        organizer: { "@type": "Organization", name: site.name, url: site.url },
      }} />
      <div className="wrap pb-12 pt-6 md:pb-16 md:pt-8">
        <Link href="/aayojan" className="text-link"><Icon name="prev" className="size-4" />सभी आयोजन</Link>
        <h1 className="page-title mt-2">{event.title}</h1>
        <p className="mt-3 max-w-[42em] text-[17px]">{event.summary}</p>
        {hasCover(event) && (
          <div className="relative mt-7 aspect-16/9 max-h-[460px] w-full overflow-hidden rounded-card">
            <EventCover event={event} sizes="(min-width: 1120px) 1060px, 100vw" eager />
          </div>
        )}
        <dl className="mt-7 grid border-b border-line sm:grid-cols-2 sm:gap-x-10 lg:grid-cols-4">
          {rows.map((r) => (
            <div key={r.label} className="flex items-start gap-3 border-t border-line py-4">
              <Icon name={r.icon} className="mt-1 size-5 text-crimson" />
              <div><dt className="text-sm text-muted">{r.label}</dt><dd className="font-medium leading-snug">{r.value}</dd></div>
            </div>
          ))}
        </dl>
        {event.description && <p className="mt-6 max-w-[42em] whitespace-pre-line">{event.description}</p>}
        <div className="mt-7 flex flex-wrap gap-3">
          <ShareButtons title={event.title} path={path} />
          {!past && <CalendarButton event={event} />}
          {event.mapUrl && <a className="btn btn-white" href={event.mapUrl} target="_blank" rel="noopener noreferrer"><Icon name="pin" />Google Maps पर देखें</a>}
        </div>
      </div>
      {contacts.length > 0 && (
        <section className="band border-t border-line bg-white">
          <div className="wrap">
            <h2 className="section-title mb-6">आयोजन के लिए संपर्क</h2>
            <ul className={contactGrid}>{contacts.map((m) => <ContactCard key={m.id} m={m} />)}</ul>
          </div>
        </section>
      )}
      <section id="photo" className="band border-t border-line">
        <div className="wrap">
          <h2 className="section-title mb-6">फोटो</h2>
          {photos.length ? <PhotoGrid photos={photos} /> : <Empty>फोटो आयोजन के बाद जोड़ी जाएंगी</Empty>}
        </div>
      </section>
    </>
  );
}
