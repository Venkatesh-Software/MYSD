import Link from "next/link";
import { AdhyakshMessage } from "@/components/home/adhyaksh";
import { PhotoStrip } from "@/components/home/photo_strip";
import { QuickHelp } from "@/components/home/quick_help";
import { EventCard, eventGrid } from "@/components/events/event_card";
import { MemberCard } from "@/components/team/member";
import { Chinh, Empty, JaiMahesh, JsonLd, SectionHead, StructureSteps, TestBadge } from "@/components/ui/bits";
import { HelplineWhatsApp } from "@/components/ui/helpline";
import { Icon } from "@/components/ui/icons";
import { site } from "@/config/site";
import { getData } from "@/lib/data";
import { formatDate, sortEvents, todayIST } from "@/lib/dates";
import { socialLinks } from "@/lib/links";
import { pageMeta } from "@/lib/meta";
import { talukas } from "@/lib/talukas";

export const metadata = pageMeta(null, site.description, "/");

export default async function Home() {
  const { members, events, seva, gallery, settings } = await getData();
  const { upcoming } = sortEvents(events, todayIST());
  // A confirmed event always wins over sample rows here.
  const next = upcoming.find((e) => !e.isTest) ?? upcoming[0];
  const preview = [...members].sort((a, b) => Number(a.isTest ?? false) - Number(b.isTest ?? false)).slice(0, 4);
  const numbers = [
    { value: talukas.length, label: "तालुके", test: false },
    { value: members.length, label: "पदाधिकारी", test: members.some((m) => m.isTest) },
    { value: events.length, label: "आयोजन", test: events.some((e) => e.isTest) },
  ];
  const social = socialLinks(settings);

  return (
    <>
      <JsonLd data={{
        "@context": "https://schema.org", "@type": "Organization", name: site.name, alternateName: [site.nameEnglish, site.shortName],
        url: site.url, logo: `${site.url}/brand/mahesh_chinh.webp`, areaServed: "Dharashiv, Maharashtra, India",
        sameAs: social.map((s) => s.href),
      }} />

      <section className="wrap grid items-center gap-8 py-10 bar:grid-cols-[1.3fr_.7fr] bar:py-16">
        <Chinh size={320} eager className="w-28 bar:order-last bar:mx-auto bar:w-64" />
        <div>
          <JaiMahesh />
          <h1 className="page-title">{site.name}</h1>
          <p className="mt-1 text-lg text-crimson">{site.motto}</p>
          <p className="mt-4 max-w-[34em] text-[17px]">आठ तालुकों के माहेश्वरी युवा एक साथ: सेवा कार्य, सांस्कृतिक आयोजन और ज़रूरत में एक दूसरे का साथ।</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/sampark" className="btn btn-crimson">मदद चाहिए? संपर्क करें</Link>
            <Link href="/sampark/team" className="btn btn-white">हमारी टीम</Link>
          </div>
          {next && (
            <p className="mt-7 border-l-2 border-saffron pl-4 text-[15px] leading-relaxed">
              <span className="block text-muted">अगला आयोजन</span>
              <Link href={`/aayojan/${next.slug}`} className="inline-flex min-h-11 items-center gap-1.5 font-medium hover:text-crimson">
                {next.title}, {formatDate(next)}
                <Icon name="next" className="size-4 text-crimson" />
              </Link>
            </p>
          )}
        </div>
      </section>

      <section className="border-y border-line bg-white py-6">
        <div className="wrap grid gap-3 lg:grid-cols-[1fr_auto_auto] lg:items-center">
          <h2 className="text-lg">धाराशिव जिले में हैं और मदद चाहिए?</h2>
          <QuickHelp />
          <HelplineWhatsApp settings={settings} text="WhatsApp हेल्पलाइन" className="h-12" />
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <SectionHead title="आगामी आयोजन" href="/aayojan" linkText="सभी आयोजन" />
          {upcoming.length ? (
            <ul className={eventGrid}>{upcoming.slice(0, 3).map((e) => <EventCard key={e.slug} event={e} past={false} />)}</ul>
          ) : (
            <Empty>नए आयोजन जल्द घोषित होंगे</Empty>
          )}
        </div>
      </section>

      <section id="seva" className="band bg-white">
        <div className="wrap">
          <SectionHead title="सेवा कार्य" test={seva.some((s) => s.isTest)} />
          <ul className="grid gap-x-10 sm:grid-cols-2 lg:grid-cols-3">
            {seva.map((s) => (
              <li key={s.id} className="flex gap-4 border-t border-line py-5">
                <Icon name={s.icon} className="mt-1 size-6 text-crimson" />
                <div>
                  <h3 className="text-[17px]">{s.title}</h3>
                  <p className="text-[15px] text-muted">{s.line}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <SectionHead title="अध्यक्ष का संदेश" />
          <AdhyakshMessage settings={settings} />
        </div>
      </section>

      <section className="band bg-white">
        <div className="wrap">
          <SectionHead title="संख्या में" />
          <dl className="grid grid-cols-3 divide-x divide-line">
            {numbers.map((n) => (
              <div key={n.label} className="flex flex-col-reverse justify-end px-4 first:pl-0 md:px-10">
                <dt className="text-[15px] text-muted">{n.label} {n.test && <TestBadge />}</dt>
                <dd className="font-title text-[44px] font-medium leading-tight text-footer">{n.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {gallery.length > 0 && (
        <section className="band">
          <div className="wrap">
            <SectionHead title="फोटो गैलरी" href="/gallery" linkText="पूरी गैलरी" />
            <PhotoStrip photos={gallery.slice(0, 10)} />
          </div>
        </section>
      )}

      <section className="band bg-white">
        <div className="wrap">
          <SectionHead title="संगठन संरचना" href="/sangathan" linkText="संगठन के बारे में" />
          <StructureSteps />
        </div>
      </section>

      <section className="band">
        <div className="wrap">
          <SectionHead title="हमारी टीम" href="/sampark/team" linkText="पूरी टीम देखें" />
          <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">{preview.map((m) => <MemberCard key={m.id} m={m} />)}</ul>
        </div>
      </section>
    </>
  );
}
