import type { Metadata, Viewport } from "next";
import { AnalyticsBootstrap } from "@/components/ui/AnalyticsBootstrap";
import { ConsentBanner } from "@/components/ui/ConsentBanner";
import { Toaster } from "@/components/ui/Toaster";
import { TrackingScripts } from "@/components/ui/TrackingScripts";
import { company, media } from "@/config/company";
import { site } from "@/config/site";
import { publicFileExists } from "@/lib/assets";
import { inter, manrope } from "./fonts";
import "./globals.css";

const favicon = publicFileExists(media.favicon) ? media.favicon : "/icons/icon-provisorio.svg";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.title,
    template: `%s | ${company.name}`,
  },
  description: site.description,
  keywords: site.keywords,
  applicationName: company.name,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: site.locale,
    url: "/",
    siteName: company.name,
    title: site.title,
    description: site.description,
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
  },
  robots: { index: true, follow: true },
  icons: { icon: favicon, apple: favicon },
  formatDetection: { telephone: false, email: false, address: false },
};

export const viewport: Viewport = {
  themeColor: "#06192d",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="pt-BR" className={`${manrope.variable} ${inter.variable}`} data-scroll-behavior="smooth">
      <body>
        <a
          href="#conteudo"
          className="sr-only z-[100] rounded-lg bg-white px-4 py-3 font-semibold text-abyss focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Pular para o conteúdo
        </a>
        {children}
        <Toaster />
        <ConsentBanner />
        <TrackingScripts />
        <AnalyticsBootstrap />
      </body>
    </html>
  );
}
