import Link from "next/link";
import { TalukaPicker } from "@/components/team/taluka_picker";
import { Chinh, JaiMahesh, StructureSteps } from "@/components/ui/bits";
import { HelplineCall, HelplineWhatsApp } from "@/components/ui/helpline";
import { Icon } from "@/components/ui/icons";
import { getData } from "@/lib/data";
import { HELPLINE_SOON } from "@/lib/links";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta(
  "संपर्क और मदद",
  "धाराशिव जिले में मदद चाहिए? अपना तालुका चुनें और माहेश्वरी युवा संगठन के पदाधिकारी से कॉल या WhatsApp पर संपर्क करें।",
  "/sampark",
);

const tiles = [
  { href: "/sampark/team", icon: "team", title: "हमारी टीम", line: "जिला पदाधिकारी और तालुका टीम" },
  { href: "#taluka", icon: "pin", title: "तालुका संपर्क", line: "8 तालुके, नज़दीकी संपर्क" },
  { href: "/aayojan", icon: "calendar", title: "आयोजन", line: "आगामी कार्यक्रम" },
  { href: "#structure", icon: "structure", title: "संगठन संरचना", line: "हम किस संगठन से जुड़े हैं" },
];

export default async function Sampark() {
  const { members, settings } = await getData();
  return (
    <>
      <section className="wrap grid items-center gap-8 py-10 bar:grid-cols-[1.3fr_.7fr] bar:py-16">
        <Chinh size={320} eager className="w-28 bar:order-last bar:mx-auto bar:w-64" />
        <div>
          <JaiMahesh />
          <h1 className="page-title">धाराशिव जिले में हैं और मदद चाहिए?</h1>
          <p className="mt-4 max-w-[34em] text-[17px]">माहेश्वरी युवा संगठन आपकी मदद के लिए बस एक कॉल दूर है। अपने तालुके के पदाधिकारी से सीधे कॉल या WhatsApp पर संपर्क करें।</p>
          <div className="mt-7 flex flex-wrap gap-3">
            <HelplineWhatsApp settings={settings} />
            <HelplineCall settings={settings} />
          </div>
          <p className="mt-3 text-sm text-muted">
            WhatsApp पर तैयार संदेश खुलेगा{!settings.helplineWhatsApp && ` · ${HELPLINE_SOON}`}
          </p>
        </div>
      </section>

      <section id="taluka" className="band border-t border-line bg-white">
        <div className="wrap">
          <h2 className="section-title">आप किस तालुके में हैं?</h2>
          <p className="text-[15px] text-muted">अपना तालुका चुनें और नज़दीकी पदाधिकारी से संपर्क करें</p>
          <TalukaPicker members={members} />
        </div>
      </section>

      <section className="band">
        <ul className="wrap grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
          {tiles.map((t) => (
            <li key={t.title}>
              <Link href={t.href} className="card flex h-full items-center gap-4 p-5 transition-colors hover:border-muted lg:block">
                <Icon name={t.icon} className="size-6 text-crimson" />
                <span className="block lg:mt-4">
                  <span className="block text-[17px] font-medium">{t.title}</span>
                  <span className="block text-[15px] leading-snug text-muted">{t.line}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section id="structure" className="band bg-white">
        <div className="wrap">
          <h2 className="section-title mb-7">संगठन संरचना</h2>
          <StructureSteps />
        </div>
      </section>
    </>
  );
}
