import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { site, structure } from "@/config/site";
import { waShareLink } from "@/lib/links";
import { Icon } from "./icons";
import { CopyLinkButton } from "./toast";

export const TestBadge = () => (
  <span className="inline-block rounded bg-test px-1.5 align-middle font-latin text-[13px] font-semibold leading-5 text-test-ink">TEST</span>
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

export const JaiMahesh = () => <p className="mb-2 text-[17px] font-medium text-crimson">जय महेश!</p>;

export const SectionHead = ({ title, note, href, linkText, test }: { title: string; note?: string; href?: string; linkText?: string; test?: boolean }) => (
  <div className="mb-7 flex items-center justify-between gap-4">
    <div>
      <h2 className="section-title">
        {title} {test && <TestBadge />}
      </h2>
      {note && <p className="text-[15px] text-muted">{note}</p>}
    </div>
    {href && (
      <Link href={href} className="text-link shrink-0">
        {linkText}
        <Icon name="next" className="size-4" />
      </Link>
    )}
  </div>
);

export const PageHead = ({ title, note, children }: { title: string; note?: ReactNode; children?: ReactNode }) => (
  <div className="wrap pb-8 pt-10 md:pb-10 md:pt-14">
    <h1 className="page-title">{title}</h1>
    {note && <p className="mt-1.5 max-w-[42em] text-muted">{note}</p>}
    {children}
  </div>
);

export const Empty = ({ children }: { children: ReactNode }) => (
  <p className="rounded-card border border-line bg-white p-5 text-muted">{children}</p>
);

export const StructureSteps = () => (
  <ol className="grid gap-x-6 md:grid-cols-4">
    {structure.map((name, i) => (
      <li key={name} className="flex items-baseline gap-4 border-t border-line py-4 md:block md:border-t-2 md:border-saffron/50 md:py-5">
        <span aria-hidden="true" className="font-title text-2xl font-medium text-crimson">{i + 1}</span>
        <span className="block font-medium leading-relaxed md:mt-2">{name}</span>
      </li>
    ))}
  </ol>
);

export const ShareButtons = ({ title, path }: { title: string; path: string }) => (
  <>
    <a className="btn btn-white" href={waShareLink(title, site.url + path)} target="_blank" rel="noopener noreferrer">
      <Icon name="whatsapp" className="size-5 text-whatsapp" />WhatsApp पर शेयर करें
    </a>
    <CopyLinkButton url={site.url + path} />
  </>
);

export const JsonLd = ({ data }: { data: object }) => (
  <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />
);
