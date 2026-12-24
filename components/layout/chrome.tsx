import Link from "next/link";
import { Chinh, TestBadge } from "@/components/ui/bits";
import { HelplineCall, HelplineWhatsApp } from "@/components/ui/helpline";
import { Icon } from "@/components/ui/icons";
import { site } from "@/config/site";
import { socialLinks } from "@/lib/links";
import type { Settings } from "@/lib/types";

export const DemoRibbon = () => (
  <div className="border-b border-saffron/50 bg-test px-4 py-2 text-center text-sm">
    <b className="text-test-ink">डेमो प्रीव्यू</b> · <TestBadge /> लिखी जानकारी नमूना है
  </div>
);

const links = [
  ["/", "मुख्य पृष्ठ"], ["/aayojan", "आयोजन"], ["/#seva", "सेवा कार्य"], ["/gallery", "गैलरी"],
  ["/sangathan", "संगठन परिचय"], ["/sampark/team", "हमारी टीम"], ["/sampark", "संपर्क"],
] as const;

export const Footer = ({ settings }: { settings: Settings }) => (
  <footer className="bg-footer pb-28 pt-10 text-[15px] text-line bar:pb-10">
    <div className="wrap grid gap-8 md:grid-cols-[1.4fr_1fr_1fr]">
      <div className="flex items-start gap-4">
        <Chinh size={72} className="size-[72px] shrink-0" />
        <div>
          <p className="text-lg font-bold text-white">{site.name}</p>
          <p>{site.motto}</p>
        </div>
      </div>
      <nav aria-label="फुटर मेनू" className="grid grid-cols-2 gap-x-4">
        {links.map(([href, label]) => (
          <Link key={href} href={href} className="flex min-h-11 items-center hover:text-white hover:underline">{label}</Link>
        ))}
      </nav>
      <div className="grid content-start gap-3">
        <HelplineWhatsApp settings={settings} text="WhatsApp हेल्पलाइन" />
        <HelplineCall settings={settings} />
        <div className="flex justify-center gap-3 empty:hidden">
          {socialLinks(settings).map((s) => (
            <a key={s.icon} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} className="grid size-12 place-items-center rounded-full bg-white text-crimson"><Icon name={s.icon} className="size-6" /></a>
          ))}
        </div>
      </div>
    </div>
    <p className="wrap mt-8 text-sm">© 2026 {site.name}</p>
  </footer>
);

export const HelplineButtons = ({ settings }: { settings: Settings }) => (
  <>
    <HelplineCall settings={settings} />
    <HelplineWhatsApp settings={settings} text="WhatsApp" />
  </>
);

export const BottomBar = ({ settings }: { settings: Settings }) => (
  <div className="fixed inset-x-0 bottom-0 z-20 grid grid-cols-2 gap-2 border-t border-line bg-white px-3 pt-2.5 pb-[max(10px,env(safe-area-inset-bottom))] bar:hidden">
    <HelplineButtons settings={settings} />
  </div>
);
