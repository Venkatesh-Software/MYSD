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
      <section className="bg-linear-160 from-haldi to-cream to-60%">
        <div className="wrap grid items-center gap-7 py-8 bar:grid-cols-[1.15fr_.85fr] bar:py-14">
          <div className="bar:order-last">
            <Chinh size={320} eager className="mx-auto w-40 p-2 shadow-[0_0_0_10px_#fff3d6] bar:w-72" />
          </div>
          <div>
            <JaiMahesh />
            <h1 className="mt-3 font-title text-[clamp(30px,4.6vw,48px)] text-footer">धाराशिव जिले में हैं और मदद चाहिए?</h1>
            <p className="mt-2 max-w-[34em] text-lg">माहेश्वरी युवा संगठन आपकी मदद के लिए बस एक कॉल दूर है। अपने तालुके के पदाधिकारी से सीधे कॉल या WhatsApp पर संपर्क करें।</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <HelplineWhatsApp settings={settings} />
              <HelplineCall settings={settings} />
            </div>
            <p className="mt-3 text-[15px]">
              WhatsApp पर तैयार संदेश खुलेगा{!settings.helplineWhatsApp && ` · ${HELPLINE_SOON}`}
            </p>
          </div>
        </div>
      </section>

      <section id="taluka" className="band bg-white">
        <div className="wrap">
          <h2 className="section-title">आप किस तालुके में हैं?</h2>
          <p className="text-[15px] text-muted">अपना तालुका चुनें और नज़दीकी पदाधिकारी से संपर्क करें</p>
          <TalukaPicker members={members} />
        </div>
      </section>

      <section className="band">
        <ul className="wrap grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
          {tiles.map((t) => (
            <li key={t.title}>
              <Link href={t.href} className="card block h-full p-5 hover:border-saffron">
                <span className="grid size-12 place-items-center rounded-xl bg-haldi text-crimson"><Icon name={t.icon} className="size-6" /></span>
                <span className="mt-3 block text-lg font-bold">{t.title}</span>
                <span className="block text-[15px] text-muted">{t.line}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section id="structure" className="band bg-white">
        <div className="wrap">
          <h2 className="section-title mb-5">संगठन संरचना</h2>
          <StructureSteps />
        </div>
      </section>
    </>
  );
}
