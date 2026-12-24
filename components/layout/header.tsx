"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useRef } from "react";
import { Chinh } from "@/components/ui/bits";
import { Icon } from "@/components/ui/icons";
import { site } from "@/config/site";

export const menu = [
  { href: "/", label: "मुख्य पृष्ठ" },
  { href: "/aayojan", label: "आयोजन" },
  { href: "/#seva", label: "सेवा कार्य" },
  { href: "/gallery", label: "गैलरी" },
  { href: "/sampark/team", label: "हमारी टीम" },
  { href: "/sampark", label: "संपर्क" },
];

const isCurrent = (href: string, path: string) =>
  href === "/aayojan" ? path.startsWith(href) : href === "/sampark" ? path === href || path.startsWith("/sampark/taluka") : path === href;

export function Header() {
  const path = usePathname();
  const sheet = useRef<HTMLDialogElement>(null);
  const close = () => sheet.current?.close();
  const links = (cls: string) =>
    menu.map((m) => (
      <Link key={m.href} href={m.href} onClick={close} aria-current={isCurrent(m.href, path) ? "page" : undefined}
        className={`flex min-h-11 items-center rounded-xl font-bold hover:bg-haldi/60 aria-[current=page]:bg-haldi aria-[current=page]:text-maroon ${cls}`}>
        {m.label}
      </Link>
    ));
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-white">
      <div className="wrap flex min-h-16 items-center gap-3 py-2">
        <Link href="/" className="flex min-w-0 items-center gap-3">
          <Chinh size={44} eager className="size-11 shrink-0 ring-2 ring-saffron" />
          <span className="min-w-0">
            <span className="block text-[15px] font-bold leading-snug">{site.name}</span>
            <span className="block font-latin text-[13px] font-semibold leading-tight text-muted">{site.nameEnglish}</span>
          </span>
        </Link>
        <nav aria-label="मुख्य मेनू" className="ml-auto hidden gap-0.5 lg:flex">{links("px-3 text-[15px]")}</nav>
        <button type="button" aria-label="मेनू खोलें" aria-haspopup="dialog" onClick={() => sheet.current?.showModal()}
          className="ml-auto grid size-11 shrink-0 place-items-center rounded-xl border border-line lg:hidden">
          <Icon name="menu" className="size-6" />
        </button>
      </div>
      <dialog ref={sheet} aria-label="मेनू" onClick={(e) => e.target === e.currentTarget && close()}
        className="m-0 w-full max-w-none rounded-b-card bg-white text-ink backdrop:bg-footer/60">
        <div className="p-4">
          <div className="mb-2 flex items-center justify-between">
            <span className="font-title text-lg font-bold text-crimson">मेनू</span>
            <button type="button" onClick={close} aria-label="मेनू बंद करें" className="grid size-11 place-items-center rounded-xl border border-line">
              <Icon name="close" className="size-6" />
            </button>
          </div>
          <nav aria-label="मोबाइल मेनू" className="grid gap-1">{links("px-4 text-lg")}</nav>
        </div>
      </dialog>
    </header>
  );
}
