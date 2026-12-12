import type { Metadata, Viewport } from "next";
import { AnalyticsBootstrap } from "@/components/ui/AnalyticsBootstrap";
import { ConsentBanner } from "@/components/ui/ConsentBanner";
import { Toaster } from "@/components/ui/Toaster";
import { TrackingScripts } from "@/components/ui/TrackingScripts";
import { company } from "@/config/company";
import { site } from "@/config/site";
import { inter, manrope } from "./fonts";
import "./globals.css";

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
  icons: {
    icon: [
      { url: "/brand/favicon.svg", type: "image/svg+xml" },
      { url: "/brand/icon-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: { url: "/brand/apple-touch-icon.png", sizes: "180x180" },
  },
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
