"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, type ReactNode } from "react";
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

/** `actions` are the helpline buttons shown at the bottom of the phone menu. */
export function Header({ actions }: { actions: ReactNode }) {
  const path = usePathname();
  const sheet = useRef<HTMLDialogElement>(null);
  const close = () => sheet.current?.close();
  const open = () => {
    sheet.current?.showModal();
    // Focus the menu itself; otherwise the browser rings the close button on every open.
    sheet.current?.focus();
  };
  useEffect(() => {
    // The menu is hidden on wide screens, so close it when a phone or tablet is turned.
    const wide = matchMedia("(min-width: 1024px)");
    const onChange = () => wide.matches && close();
    wide.addEventListener("change", onChange);
    return () => wide.removeEventListener("change", onChange);
  }, []);
  const links = (cls: string) =>
    menu.map((m) => (
      <Link key={m.href} href={m.href} onClick={close} aria-current={isCurrent(m.href, path) ? "page" : undefined}
        className={`flex items-center font-medium transition-colors hover:text-crimson aria-[current=page]:text-crimson ${cls}`}>
        {m.label}
      </Link>
    ));
  const brand = (
    <Link href="/" onClick={close} className="flex min-w-0 items-center gap-3">
      <Chinh size={44} eager className="size-11 shrink-0 ring-1 ring-saffron" />
      <span className="min-w-0">
        <span className="block text-[15px] font-semibold leading-snug">{site.name}</span>
        <span className="hidden font-latin text-[13px] leading-tight text-muted sm:block">{site.nameEnglish}</span>
      </span>
    </Link>
  );
  return (
    <header className="sticky top-0 z-30 border-b border-line bg-white">
      <div className="wrap flex min-h-16 items-center gap-3 py-2">
        {brand}
        <nav aria-label="मुख्य मेनू" className="ml-auto hidden gap-7 lg:flex">{links("min-h-11 border-b-2 border-transparent px-0.5 pt-0.5 text-[15px] aria-[current=page]:border-crimson")}</nav>
        <button type="button" aria-label="मेनू खोलें" aria-haspopup="dialog" onClick={open}
          className="ml-auto grid size-11 shrink-0 place-items-center rounded-btn border border-line lg:hidden">
          <Icon name="menu" className="size-5" />
        </button>
      </div>
      <dialog ref={sheet} tabIndex={-1} aria-label="मेनू"
        className="m-0 h-dvh max-h-none w-full max-w-none flex-col bg-white text-ink outline-none transition-opacity duration-200 open:flex lg:open:hidden starting:open:opacity-0">
        <div className="border-b border-line bg-white">
          <div className="wrap flex min-h-16 items-center gap-3 py-2">
            {brand}
            <button type="button" onClick={close} aria-label="मेनू बंद करें" className="ml-auto grid size-11 shrink-0 place-items-center rounded-btn border border-line">
              <Icon name="close" className="size-5" />
            </button>
          </div>
        </div>
        <nav aria-label="मोबाइल मेनू" className="wrap grid flex-1 content-start overflow-y-auto py-3">{links("min-h-14 border-b border-line text-lg")}</nav>
        <div className="border-t border-line bg-white px-3 pt-2.5 pb-[max(10px,env(safe-area-inset-bottom))]">
          <div className="grid grid-cols-2 gap-2">{actions}</div>
        </div>
      </dialog>
    </header>
  );
}
