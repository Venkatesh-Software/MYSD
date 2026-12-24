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
    <span className="grid shrink-0 place-items-center overflow-hidden rounded-full bg-cream ring-1 ring-saffron/70" style={{ width: size, height: size }}>
      {photo && !broken ? (
        <Image src={photo} alt={`${name} की फोटो`} width={size} height={size} className="size-full object-cover" onError={() => setBroken(true)} />
      ) : (
        <svg viewBox="0 0 24 24" fill="#d8c4ac" aria-hidden="true" className="size-[55%]">
          <circle cx="12" cy="8" r="4.2" />
          <path d="M3.5 21c.8-4.6 4.2-7 8.5-7s7.7 2.4 8.5 7z" />
        </svg>
      )}
    </span>
  );
}

const round = "grid size-11 place-items-center rounded-full border border-line bg-white transition-colors hover:border-muted";

function ContactButtons({ m, className = "" }: { m: Member; className?: string }) {
  const mobile = m.showPhone ? m.mobile : undefined;
  const wa = m.showPhone ? (m.whatsapp ?? m.mobile) : undefined;
  const missing = missingNumberText(m);
  const call = <Icon name="call" />;
  const chat = <Icon name="whatsapp" className="size-5" />;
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
    <li className="card relative flex flex-col items-center px-3 pb-5 pt-6 text-center">
      {m.isTest && <span className="absolute right-2.5 top-2"><TestBadge /></span>}
      <Avatar photo={m.photo} name={m.name} size={80} />
      <p className="mt-4 font-title text-[17px] font-medium leading-snug">{m.name}</p>
      <p className="mt-0.5 text-[15px] text-crimson">{m.post}</p>
      <p className="text-sm text-muted">{m.town ?? talukaName(m.taluka)}</p>
      <ContactButtons m={m} className="mt-auto pt-4" />
    </li>
  );
}

/** Wide card for taluka contacts. */
export function ContactCard({ m }: { m: Member }) {
  return (
    <li className="card flex items-center gap-4 p-4">
      <Avatar photo={m.photo} name={m.name} size={56} />
      <div className="min-w-0 flex-1">
        <p className="font-title text-[17px] font-medium leading-snug">{m.name} {m.isTest && <TestBadge />}</p>
        <p className="text-[15px] leading-snug text-crimson">{m.post}</p>
        <p className="text-sm text-muted">{m.town ?? `${talukaName(m.taluka)} तालुका`}</p>
      </div>
      <ContactButtons m={m} />
    </li>
  );
}

export const contactGrid = "grid grid-cols-[repeat(auto-fit,minmax(min(300px,100%),1fr))] gap-4";

export function TalukaContacts({ name, members }: { name: string; members: Member[] }) {
  return members.length ? (
    <ul className={contactGrid}>{members.map((m) => <ContactCard key={m.id} m={m} />)}</ul>
  ) : (
    <div className="rounded-card border border-line bg-cream p-5 text-muted">
      {name} तालुके के संपर्क जल्द जोड़े जाएंगे। तब तक ऊपर दिए हेल्पलाइन बटन से संपर्क करें।
    </div>
  );
}
