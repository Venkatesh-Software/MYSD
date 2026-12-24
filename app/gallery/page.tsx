import Link from "next/link";
import { PhotoGrid } from "@/components/gallery/photo_grid";
import { Empty, PageHead, TestBadge } from "@/components/ui/bits";
import { getData } from "@/lib/data";
import { formatDate } from "@/lib/dates";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("गैलरी", "धाराशिव जिल्हा माहेश्वरी युवा संगठन के आयोजनों और सेवा कार्यों की फोटो।", "/gallery");

export default async function Gallery() {
  const { gallery, events } = await getData();
  const albums = events
    .map((event) => ({ event, photos: gallery.filter((p) => p.eventSlug === event.slug) }))
    .filter((a) => a.photos.length)
    .sort((a, b) => b.event.date.localeCompare(a.event.date));
  const others = gallery.filter((p) => !events.some((e) => e.slug === p.eventSlug));
  return (
    <>
      <PageHead title="गैलरी" note="हमारे आयोजनों और सेवा कार्यों की झलक" />
      <div className="wrap grid gap-10 pb-14">
        {gallery.length === 0 && <Empty>फोटो जल्द जोड़ी जाएंगी</Empty>}
        {albums.map(({ event, photos }) => (
          <section key={event.slug}>
            <h2 className="font-title text-xl md:text-2xl">
              <Link href={`/aayojan/${event.slug}`} className="hover:text-crimson">{event.title}</Link> {event.isTest && <TestBadge />}
            </h2>
            <p className="mb-4 text-[15px] text-muted">{formatDate(event)} · {photos.length} फोटो</p>
            <PhotoGrid photos={photos} />
          </section>
        ))}
        {others.length > 0 && (
          <section>
            <h2 className="mb-4 font-title text-xl md:text-2xl">अन्य फोटो</h2>
            <PhotoGrid photos={others} />
          </section>
        )}
      </div>
    </>
  );
}
