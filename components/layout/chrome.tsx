import Link from "next/link";
import { Chinh } from "@/components/ui/bits";
import { HelplineCall, HelplineWhatsApp } from "@/components/ui/helpline";
import { Icon } from "@/components/ui/icons";
import { site } from "@/config/site";
import { socialLinks } from "@/lib/links";
import type { Settings } from "@/lib/types";

const links = [
  ["/", "मुख्य पृष्ठ"], ["/aayojan", "आयोजन"], ["/#seva", "सेवा कार्य"], ["/gallery", "गैलरी"],
  ["/sangathan", "संगठन परिचय"], ["/sampark/team", "हमारी टीम"], ["/sampark", "संपर्क"],
] as const;

export const Footer = ({ settings }: { settings: Settings }) => (
  <footer className="bg-footer pb-28 pt-12 text-[15px] text-line/80 bar:pb-10">
    <div className="wrap grid gap-10 md:grid-cols-[1.5fr_1.1fr_.8fr]">
      <div className="flex items-start gap-4">
        <Chinh size={56} className="size-14 shrink-0" />
        <div>
          <p className="text-[17px] font-medium text-white">{site.name}</p>
          <p>{site.motto}</p>
        </div>
      </div>
      <nav aria-label="फुटर मेनू" className="grid grid-cols-2 gap-x-4">
        {links.map(([href, label]) => (
          <Link key={href} href={href} className="flex min-h-11 items-center hover:text-white hover:underline">{label}</Link>
        ))}
      </nav>
      <div className="grid content-start gap-3">
        <HelplineWhatsApp settings={settings} text="WhatsApp हेल्पलाइन" tone="btn-dark" />
        <HelplineCall settings={settings} tone="btn-dark" />
        <div className="flex justify-center gap-3 empty:hidden">
          {socialLinks(settings).map((s) => (
            <a key={s.icon} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label} className="grid size-11 place-items-center rounded-full border border-white/25 text-white hover:border-white/70"><Icon name={s.icon} className="size-5" /></a>
          ))}
        </div>
      </div>
    </div>
    <p className="wrap mt-10 text-sm">© 2026 {site.name}</p>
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
