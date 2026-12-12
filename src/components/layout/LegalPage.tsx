import type { ReactNode } from "react";
import { Footer } from "./Footer";
import { Header } from "./Header";
import { TopBar } from "./TopBar";
import { Logo } from "@/components/ui/Logo";
import { site } from "@/config/site";

/** Estrutura das páginas institucionais (política, termos). */
export function LegalPage({
  title,
  intro,
  children,
  eyebrow = "Documento",
  showUpdated = true,
}: {
  title: string;
  intro: string;
  children: ReactNode;
  eyebrow?: string;
  showUpdated?: boolean;
}) {
  return (
    <>
      <TopBar />
      <Header logoOnDark={<Logo tone="light" />} logoOnLight={<Logo tone="dark" priority />} startDark={false} />
      <main id="conteudo" className="bg-white">
        <div className="border-b border-line bg-mist">
          <div className="mx-auto max-w-3xl px-5 py-14 sm:px-8 lg:py-20">
            <p className="eyebrow">{eyebrow}</p>
            <h1 className="mt-4 text-[clamp(2rem,3vw+1rem,3rem)] leading-[1.05] font-extrabold tracking-[-0.03em]">{title}</h1>
            <p className="mt-5 text-[1.0625rem] leading-relaxed">{intro}</p>
            {showUpdated ? <p className="mt-4 text-sm">Última atualização: {site.legalUpdatedAt}.</p> : null}
          </div>
        </div>
        <article className="legal mx-auto max-w-3xl px-5 py-14 text-[1.0313rem] leading-[1.75] sm:px-8 lg:py-16 [&_h2]:mt-12 [&>h2:first-child]:mt-0 [&_h2]:mb-4 [&_h2]:text-[1.5rem] [&_h2]:leading-tight [&_h2]:font-extrabold [&_h2]:tracking-[-0.02em] [&_li]:mt-2 [&_p]:mt-4 [&_ul]:mt-4 [&_ul]:list-disc [&_ul]:pl-6">
          {children}
        </article>
      </main>
      <Footer logo={<Logo tone="light" variant="stacked" />} />
    </>
  );
}
