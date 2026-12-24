import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { TalukaContacts } from "@/components/team/member";
import { PageHead, ShareButtons } from "@/components/ui/bits";
import { HelplineCall, HelplineWhatsApp } from "@/components/ui/helpline";
import { site } from "@/config/site";
import { getData } from "@/lib/data";
import { pageMeta } from "@/lib/meta";
import { talukaContacts, talukas } from "@/lib/talukas";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => talukas.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const t = talukas.find((x) => x.slug === slug);
  if (!t) return {};
  return pageMeta(`${t.name} तालुका संपर्क`, `${t.name} तालुके में मदद के लिए माहेश्वरी युवा संगठन के पदाधिकारी से कॉल या WhatsApp पर संपर्क करें।`, `/sampark/taluka/${slug}`);
}

export default async function Taluka({ params }: Props) {
  const { slug } = await params;
  const t = talukas.find((x) => x.slug === slug);
  if (!t) notFound();
  const { members, settings } = await getData();
  return (
    <>
      <PageHead title={`${t.name} तालुका संपर्क`} note="नज़दीकी पदाधिकारी से सीधे कॉल या WhatsApp पर संपर्क करें।">
        <div className="mt-6 flex flex-wrap gap-3">
          <HelplineWhatsApp settings={settings} text="WhatsApp हेल्पलाइन" />
          <HelplineCall settings={settings} />
        </div>
      </PageHead>
      <section className="band border-t border-line bg-white">
        <div className="wrap">
          <h2 className="section-title mb-6">{t.name} के पदाधिकारी</h2>
          <TalukaContacts name={t.name} members={talukaContacts(members, t.slug)} />
          <div className="mt-8 flex flex-wrap gap-3">
            <ShareButtons title={`${t.name} तालुका संपर्क | ${site.name}`} path={`/sampark/taluka/${t.slug}`} />
          </div>
          <Link href="/sampark#taluka" className="text-link mt-4">सभी तालुके देखें</Link>
        </div>
      </section>
    </>
  );
}
