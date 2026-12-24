import type { Metadata, Viewport } from "next";
import { Lora, Noto_Sans_Devanagari, Nunito, Tiro_Devanagari_Hindi } from "next/font/google";
import type { ReactNode } from "react";
import { BottomBar, Footer, HelplineButtons } from "@/components/layout/chrome";
import { Header } from "@/components/layout/header";
import { ToastHost } from "@/components/ui/toast";
import { site } from "@/config/site";
import { getData } from "@/lib/data";
import "./globals.css";

const lora = Lora({ subsets: ["latin"], variable: "--font-lora", display: "swap" });
const nunito = Nunito({ subsets: ["latin"], variable: "--font-nunito", display: "swap" });
const deva = Noto_Sans_Devanagari({ subsets: ["devanagari"], variable: "--font-deva", display: "swap" });

const tiro = Tiro_Devanagari_Hindi({ subsets: ["devanagari"], weight: "400", variable: "--font-tiro", display: "swap" });

// Pages refresh hourly: new sheet rows appear and finished events move to "past".
export const revalidate = 3600;

export async function generateMetadata(): Promise<Metadata> {
  const { hasTest } = await getData();
  return {
    metadataBase: new URL(site.url),
    title: { default: `${site.name} | ${site.shortName}`, template: `%s | ${site.name}` },
    description: site.description,
    robots: hasTest ? { index: false, follow: false } : { index: true, follow: true },
    formatDetection: { telephone: false },
  };
}

export const viewport: Viewport = { themeColor: "#ffffff", colorScheme: "light" };

export default async function RootLayout({ children }: { children: ReactNode }) {
  const { settings } = await getData();
  return (
    <html lang="hi" data-scroll-behavior="smooth" className={`${lora.variable} ${nunito.variable} ${deva.variable} ${tiro.variable}`}>
      <body>
        <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-2 focus:top-2 focus:z-50 focus:bg-white focus:p-3">मुख्य सामग्री पर जाएं</a>
        <Header actions={<HelplineButtons settings={settings} />} />
        <main id="main">{children}</main>
        <Footer settings={settings} />
        <BottomBar settings={settings} />
        <ToastHost />
      </body>
    </html>
  );
}
