"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useState } from "react";
import { Play } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { sectionIds } from "@/config/navigation";
import { portfolio } from "@/data/portfolio";
import type { PortfolioMedia } from "@/types";

const Lightbox = dynamic(() => import("@/components/interactive/Lightbox").then((m) => m.Lightbox), { ssr: false });

type FlatItem = { media: PortfolioMedia; caseIndex: number; caption: string };

const items: FlatItem[] = portfolio.flatMap((c, caseIndex) =>
  c.media.map((media) => ({
    media,
    caseIndex,
    caption: [c.title, c.city, c.caption].filter(Boolean).join(" — "),
  })),
);

/**
 * Galeria de casos reais. Oculta em produção enquanto não houver material cadastrado
 * em src/data/portfolio.ts. Em desenvolvimento, mostra como cadastrar.
 */
export function Portfolio() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  if (portfolio.length === 0) {
    if (process.env.NODE_ENV !== "development") return null;
    return (
      <section aria-label="Serviços realizados (pendente)" className="bg-white py-14">
        <Container>
          <div className="rounded-2xl border-2 border-dashed border-line p-8 text-center text-sm text-slate">
            <p className="font-display text-base font-bold text-abyss">Seção “Serviços realizados” oculta em produção</p>
            <p className="mt-2">
              Cadastre fotos e vídeos reais em <code>src/data/portfolio.ts</code> para exibir a galeria. Esta mensagem só aparece em
              desenvolvimento.
            </p>
          </div>
        </Container>
      </section>
    );
  }

  return (
    <section id={sectionIds.servicos} aria-labelledby="servicos-titulo" className="bg-white py-20 lg:py-28">
      <Container>
        <div className="max-w-2xl">
          <p className="eyebrow">Serviços realizados</p>
          <h2 id="servicos-titulo" className="mt-4 text-[clamp(1.875rem,2.2vw+1.1rem,2.875rem)] leading-[1.08] font-extrabold tracking-[-0.025em]">
            Veja nosso trabalho na prática.
          </h2>
        </div>

        <div className="mt-12 grid gap-10">
          {portfolio.map((c, caseIndex) => {
            const details = [
              ["Cidade", c.city],
              ["Tipo de piscina", c.poolType],
              ["Problema relatado", c.reportedProblem],
              ["Origem identificada", c.identifiedOrigin],
            ].filter(([, v]) => Boolean(v)) as [string, string][];
            return (
              <article key={c.id} className="grid gap-6 border-t border-line pt-8 lg:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] lg:gap-12">
                <div>
                  <h3 className="text-xl font-bold tracking-[-0.01em]">{c.title}</h3>
                  {details.length ? (
                    <dl className="mt-4 grid gap-3 text-[0.9375rem]">
                      {details.map(([label, value]) => (
                        <div key={label}>
                          <dt className="text-[0.8125rem] text-slate">{label}</dt>
                          <dd className="font-semibold text-abyss">{value}</dd>
                        </div>
                      ))}
                    </dl>
                  ) : null}
                  {c.caption ? <p className="mt-4 text-[0.9375rem]">{c.caption}</p> : null}
                </div>
                <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                  {c.media.map((m) => {
                    const flatIndex = items.findIndex((it) => it.media === m && it.caseIndex === caseIndex);
                    return (
                      <li key={m.src}>
                        <button
                          type="button"
                          onClick={() => setOpenIndex(flatIndex)}
                          className="group relative block aspect-[4/3] w-full overflow-hidden rounded-xl bg-mist"
                          aria-label={`Ampliar: ${m.alt}`}
                        >
                          <Image
                            src={m.type === "video" ? m.poster : m.src}
                            alt={m.alt}
                            fill
                            sizes="(min-width: 1024px) 22vw, (min-width: 640px) 30vw, 46vw"
                            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                            loading="lazy"
                          />
                          {m.type === "video" ? (
                            <span className="absolute inset-0 grid place-items-center bg-abyss/25">
                              <span className="grid size-12 place-items-center rounded-full bg-white/90 text-abyss">
                                <Play size={20} aria-hidden="true" />
                              </span>
                            </span>
                          ) : null}
                        </button>
                      </li>
                    );
                  })}
                </ul>
              </article>
            );
          })}
        </div>
      </Container>

      {openIndex !== null ? (
        <Lightbox
          items={items.map((it) => ({ media: it.media, caption: it.caption }))}
          index={openIndex}
          onIndexChange={setOpenIndex}
          onClose={() => setOpenIndex(null)}
        />
      ) : null}
    </section>
  );
}
