"use client";
import Image from "next/image";
import { useState } from "react";
import { Icon } from "@/components/ui/icons";
import { ToastButton } from "@/components/ui/toast";
import { TestBadge } from "@/components/ui/bits";
import { missingNumberText, telLink, waLink } from "@/lib/links";
import { talukaName } from "@/lib/talukas";
import type { Member } from "@/lib/types";

export function Avatar({ photo, name, size }: { photo?: string; name: string; size: number }) {
  const [broken, setBroken] = useState(false);
  return (
    <span className="grid shrink-0 place-items-center overflow-hidden rounded-full bg-haldi/60 ring-3 ring-saffron/60" style={{ width: size, height: size }}>
      {photo && !broken ? (
        <Image src={photo} alt={`${name} की फोटो`} width={size} height={size} className="size-full object-cover" onError={() => setBroken(true)} />
      ) : (
        <svg viewBox="0 0 24 24" fill="#c9b29a" aria-hidden="true" className="size-[55%]">
          <circle cx="12" cy="8" r="4.2" />
          <path d="M3.5 21c.8-4.6 4.2-7 8.5-7s7.7 2.4 8.5 7z" />
        </svg>
      )}
    </span>
  );
}

const round = "grid size-12 place-items-center rounded-full border border-line bg-white hover:border-saffron";

function ContactButtons({ m, className = "" }: { m: Member; className?: string }) {
  const mobile = m.showPhone ? m.mobile : undefined;
  const wa = m.showPhone ? (m.whatsapp ?? m.mobile) : undefined;
  const missing = missingNumberText(m);
  const call = <Icon name="call" />;
  const chat = <Icon name="whatsapp" className="size-6" />;
  return (
    <div className={`flex gap-2 ${className}`}>
      {mobile ? (
        <a className={`${round} text-crimson`} href={telLink(mobile)} aria-label={`${m.name} को कॉल करें`}>{call}</a>
      ) : (
        <ToastButton className={`${round} text-crimson`} label={`${m.name} को कॉल करें`} text={missing}>{call}</ToastButton>
      )}
      {wa ? (
        <a className={`${round} text-whatsapp`} href={waLink(wa, "जय महेश!")} target="_blank" rel="noopener noreferrer" aria-label={`${m.name} को WhatsApp करें`}>{chat}</a>
      ) : (
        <ToastButton className={`${round} text-whatsapp`} label={`${m.name} को WhatsApp करें`} text={missing}>{chat}</ToastButton>
      )}
    </div>
  );
}

/** Tall card for the team grid. */
export function MemberCard({ m }: { m: Member }) {
  return (
    <li className={`flex flex-col items-center rounded-card border border-t-4 border-line bg-white px-2 py-4 text-center shadow-sm shadow-crimson/5 ${m.isTest ? "border-t-saffron" : "border-t-crimson"}`}>
      <Avatar photo={m.photo} name={m.name} size={90} />
      <p className="mt-3 font-title text-base font-bold leading-snug">{m.name}</p>
      <p className="text-[15px] font-bold text-crimson">{m.post}</p>
      <p className="text-sm text-muted">{m.town ?? talukaName(m.taluka)}</p>
      {m.isTest && <TestBadge />}
      <ContactButtons m={m} className="mt-auto pt-3" />
    </li>
  );
}

/** Wide card for taluka contacts. */
export function ContactCard({ m }: { m: Member }) {
  return (
    <li className={`flex items-center gap-3 rounded-card border border-line bg-white p-3 ${m.isTest ? "border-t-4 border-t-saffron" : ""}`}>
      <Avatar photo={m.photo} name={m.name} size={58} />
      <div className="min-w-0 flex-1">
        <p className="font-title text-base font-bold leading-snug">{m.name} {m.isTest && <TestBadge />}</p>
        <p className="text-[15px] font-bold text-crimson">{m.post}</p>
        <p className="text-sm text-muted">{m.town ?? `${talukaName(m.taluka)} तालुका`}</p>
      </div>
      <ContactButtons m={m} />
    </li>
  );
}

export const contactGrid = "grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-3";

export function TalukaContacts({ name, members }: { name: string; members: Member[] }) {
  return members.length ? (
    <ul className={contactGrid}>{members.map((m) => <ContactCard key={m.id} m={m} />)}</ul>
  ) : (
    <div className="rounded-card border-2 border-dashed border-saffron/60 bg-cream p-5">
      {name} तालुके के संपर्क जल्द जोड़े जाएंगे। तब तक ऊपर दिए हेल्पलाइन बटन से संपर्क करें।
    </div>
  );
}
