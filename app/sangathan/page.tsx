import Link from "next/link";
import { AdhyakshMessage } from "@/components/home/adhyaksh";
import { PageHead, StructureSteps, TestBadge } from "@/components/ui/bits";
import { site } from "@/config/site";
import { getData } from "@/lib/data";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta("संगठन परिचय", "धाराशिव जिल्हा माहेश्वरी युवा संगठन का परिचय, उद्देश्य, संरचना और अध्यक्ष का संदेश।", "/sangathan");

const goals = [
  { title: "सेवा", line: "ज़रूरत के समय समाज के साथ खड़े रहना" },
  { title: "संस्कार", line: "अपनी परंपरा और मूल्यों को आगे बढ़ाना" },
  { title: "संगठन", line: "आठों तालुकों के युवाओं को जोड़ना" },
  { title: "सहयोग", line: "एक दूसरे की मदद से आगे बढ़ना" },
];

export default async function About() {
  const { settings } = await getData();
  return (
    <>
      <PageHead title="संगठन परिचय" note={site.motto} />
      <section className="wrap pb-10">
        <h2 className="section-title mb-3">हमारे बारे में {!settings.aboutText && <TestBadge />}</h2>
        <p className="max-w-[42em] whitespace-pre-line text-lg">
          {settings.aboutText ?? `${site.name} धाराशिव जिले के आठ तालुकों के माहेश्वरी युवाओं का संगठन है। संगठन का आधिकारिक परिचय जल्द जोड़ा जाएगा।`}
        </p>
      </section>
      <section className="band bg-white">
        <div className="wrap">
          <h2 className="section-title mb-5">हमारे उद्देश्य</h2>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {goals.map((g) => (
              <li key={g.title} className="rounded-card border border-t-4 border-line border-t-saffron bg-cream p-5">
                <h3 className="text-xl text-crimson">{g.title}</h3>
                <p>{g.line}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section className="band">
        <div className="wrap">
          <h2 className="section-title mb-5">संगठन संरचना</h2>
          <StructureSteps />
        </div>
      </section>
      <section className="band bg-white">
        <div className="wrap">
          <h2 className="section-title mb-5">अध्यक्ष का संदेश</h2>
          <AdhyakshMessage settings={settings} />
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/sampark/team" className="btn btn-crimson">पूरी टीम देखें</Link>
            <Link href="/judiye" className="btn btn-white">संगठन से जुड़ें</Link>
          </div>
        </div>
      </section>
    </>
  );
}
