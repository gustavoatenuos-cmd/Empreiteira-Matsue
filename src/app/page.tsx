import { DiagnosticRoot } from "@/components/interactive/DiagnosticRoot";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { TopBar } from "@/components/layout/TopBar";
import { About } from "@/components/sections/About";
import { Benefits } from "@/components/sections/Benefits";
import { FAQ } from "@/components/sections/FAQ";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { Guarantee } from "@/components/sections/Guarantee";
import { Hero } from "@/components/sections/Hero";
import { InteractivePool } from "@/components/sections/InteractivePool";
import { Portfolio } from "@/components/sections/Portfolio";
import { Process } from "@/components/sections/Process";
import { ServiceAreas } from "@/components/sections/ServiceAreas";
import { Symptoms } from "@/components/sections/Symptoms";
import { Testimonials } from "@/components/sections/Testimonials";
import { WaterCalculator } from "@/components/sections/WaterCalculator";
import { ConversionDock } from "@/components/ui/ConversionDock";
import { DevNotice } from "@/components/ui/DevNotice";
import { Logo } from "@/components/ui/Logo";
import { media } from "@/config/company";
import { getFaq } from "@/data/faq";
import { publicFileExists } from "@/lib/assets";
import { buildStructuredData, serializeJsonLd } from "@/lib/structuredData";
import { isWhatsAppConfigured } from "@/lib/whatsapp";
import { preload } from "react-dom";

function pendingItems(): string[] {
  const items: string[] = [];
  if (!isWhatsAppConfigured()) items.push("WhatsApp: defina NEXT_PUBLIC_WHATSAPP_NUMBER no .env.local.");
  if (!publicFileExists(media.logo)) items.push("Logotipo: adicione public/brand/logo-matsue.png (versão limpa).");
  if (!publicFileExists(media.logoWhite)) items.push("Logotipo branco: adicione public/brand/logo-matsue-white.png.");
  if (!process.env.NEXT_PUBLIC_SITE_URL) items.push("Domínio: defina NEXT_PUBLIC_SITE_URL para canonical e sitemap.");
  return items;
}

export default function HomePage() {
  // A textura de água do hero é descoberta só pelo CSS; o preload antecipa o carregamento (LCP).
  preload("/images/textures/caustics.webp", { as: "image", fetchPriority: "high" });
  const faq = getFaq();
  const jsonLd = buildStructuredData(faq);

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(jsonLd) }} />
      <TopBar />
      <Header logoOnDark={<Logo tone="light" priority />} logoOnLight={<Logo tone="dark" />} />
      <main id="conteudo">
        <Hero />
        <Benefits />
        <Symptoms />
        <WaterCalculator />
        <InteractivePool />
        <Process />
        <Guarantee />
        <Portfolio />
        <About />
        <Testimonials />
        <ServiceAreas />
        <FAQ items={faq} />
        <FinalCTA />
      </main>
      <Footer logo={<Logo tone="light" />} />
      <ConversionDock />
      <DiagnosticRoot />
      <DevNotice items={pendingItems()} />
    </>
  );
}
