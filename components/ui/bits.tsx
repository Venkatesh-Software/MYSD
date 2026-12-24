import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { site, structure } from "@/config/site";
import { waShareLink } from "@/lib/links";
import { Icon } from "./icons";
import { CopyLinkButton } from "./toast";

export const TestBadge = () => (
  <span className="inline-block rounded-md border border-saffron/50 bg-test px-1.5 align-middle font-latin text-[13px] font-extrabold leading-5 tracking-wide text-test-ink">
    TEST
  </span>
);

/** The Mahesh chinh, always on a white circle. */
export const Chinh = ({ size, className = "", eager }: { size: number; className?: string; eager?: boolean }) => (
  <Image
    src="/brand/mahesh_chinh.webp"
    alt="महेश चिह्न: सेवा, त्याग, सदाचार"
    width={size}
    height={size}
    loading={eager ? "eager" : "lazy"}
    fetchPriority={eager && size > 100 ? "high" : undefined}
    className={`aspect-square rounded-full bg-white ${className}`}
  />
);

export const JaiMahesh = () => (
  <span className="inline-block rounded-full bg-crimson px-4 py-1 font-bold text-white">जय महेश!</span>
);

export const SectionHead = ({ title, note, href, linkText, test }: { title: string; note?: string; href?: string; linkText?: string; test?: boolean }) => (
  <div className="mb-6 flex flex-wrap items-end justify-between gap-x-6 gap-y-1">
    <div>
      <h2 className="section-title">
        {title} {test && <TestBadge />}
      </h2>
      {note && <p className="mt-1 text-[15px] text-muted">{note}</p>}
    </div>
    {href && <Link href={href} className="text-link">{linkText}</Link>}
  </div>
);

export const PageHead = ({ title, note, children }: { title: string; note?: ReactNode; children?: ReactNode }) => (
  <div className="bg-linear-to-b from-haldi to-cream">
    <div className="wrap py-8 md:py-12">
      <h1 className="font-title text-[clamp(30px,4.6vw,48px)] text-footer">{title}</h1>
      {note && <p className="mt-2 max-w-[42em] text-ink">{note}</p>}
      {children}
    </div>
  </div>
);

export const Empty = ({ children }: { children: ReactNode }) => (
  <div className="rounded-card border-2 border-dashed border-saffron/60 bg-white p-5 text-ink">{children}</div>
);

export const StructureSteps = () => (
  <ol className="grid max-w-[680px] gap-2">
    {structure.map((name, i) => {
      const us = name === site.name;
      return (
        <li key={name} className={`flex items-center gap-3 rounded-btn px-4 py-3 ${us ? "border-2 border-saffron bg-haldi font-bold" : "border border-line bg-cream font-medium"}`}>
          <span aria-hidden="true" className="grid size-8 shrink-0 place-items-center rounded-full bg-crimson font-latin text-sm font-extrabold text-white">{i + 1}</span>
          {name}
        </li>
      );
    })}
  </ol>
);

export const ShareButtons = ({ title, path }: { title: string; path: string }) => (
  <>
    <a className="btn btn-whatsapp" href={waShareLink(title, site.url + path)} target="_blank" rel="noopener noreferrer">
      <Icon name="share" />WhatsApp पर शेयर करें
    </a>
    <CopyLinkButton url={site.url + path} />
  </>
);

export const JsonLd = ({ data }: { data: object }) => (
  <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />
);
