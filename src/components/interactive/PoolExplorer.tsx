"use client";

import { useState, type ReactNode } from "react";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { poolPoints } from "@/data/poolPoints";
import { track } from "@/lib/analytics";
import { poolPointMessage } from "@/lib/whatsapp";
import type { PoolPointId } from "@/types";
import { PoolHotspot } from "./PoolHotspot";
import { PoolOverlay } from "./PoolOverlay";
import { HOTSPOTS, VIEWBOX, toPercent } from "./poolGeometry";

const positions = Object.fromEntries(poolPoints.map((p) => [p.id, toPercent(HOTSPOTS[p.id]!)])) as Record<
  PoolPointId,
  { left: number; top: number }
>;

/** Parte interativa da piscina: pontos, realce, painel explicativo e lista acessível. */
export function PoolExplorer({ scene }: { scene: ReactNode }) {
  const [selected, setSelected] = useState<PoolPointId>("tubulacoes");
  const current = poolPoints.find((p) => p.id === selected) ?? poolPoints[0]!;

  const select = (id: PoolPointId, via: "mapa" | "lista") => {
    setSelected(id);
    track("pool_interaction", { section: "piscina_interativa", button: via, point: id });
  };

  return (
    <div className="mt-10 grid gap-8 lg:mt-14 lg:grid-cols-[minmax(0,8fr)_minmax(0,4fr)] lg:gap-12">
      <div>
        <div className="relative -mx-3 sm:mx-0" style={{ aspectRatio: `${VIEWBOX.w} / ${VIEWBOX.h}` }}>
          {scene}
          <PoolOverlay selected={selected} selectedTitle={current.title} />
          {poolPoints.map((point) => (
            <PoolHotspot
              key={point.id}
              point={point}
              left={positions[point.id].left}
              top={positions[point.id].top}
              selected={selected === point.id}
              onSelect={() => select(point.id, "mapa")}
            />
          ))}
        </div>
        <p className="mt-3 text-[0.8125rem] leading-relaxed text-slate">
          Ilustração esquemática em corte. Nem toda piscina possui todos esses componentes, e a origem de uma perda só é confirmada com inspeção.
        </p>
      </div>

      <div className="lg:pt-6">
        <div aria-live="polite" className="rounded-2xl border border-line bg-white p-6 shadow-[0_24px_50px_-34px_rgba(6,25,45,0.5)] sm:p-7">
          <div className="flex items-center gap-3">
            <span className="grid size-9 place-items-center rounded-full bg-cyan font-display text-sm font-extrabold text-abyss tabular-nums">
              {Number(current.number)}
            </span>
            <h3 className="text-[1.375rem] leading-tight font-extrabold tracking-[-0.02em]">{current.title}</h3>
          </div>
          <p className="mt-4 leading-relaxed">{current.description}</p>
          <WhatsAppButton
            message={poolPointMessage(current.title)}
            section="piscina_interativa"
            trackLabel={`Perguntar sobre ${current.title}`}
            variant="primary"
            className="mt-6 w-full"
            extraParams={{ point: current.id }}
          >
            Perguntar a um especialista
          </WhatsAppButton>
        </div>

        <ul className="mt-6 grid gap-1.5" aria-label="Pontos possíveis de vazamento">
          {poolPoints.map((point) => {
            const active = point.id === selected;
            return (
              <li key={point.id}>
                <button
                  type="button"
                  aria-pressed={active}
                  onClick={() => select(point.id, "lista")}
                  className={`flex min-h-12 w-full items-center gap-3.5 rounded-xl px-3.5 py-2.5 text-left text-[0.9875rem] transition-colors ${
                    active ? "bg-white font-semibold text-abyss shadow-[0_8px_20px_-14px_rgba(6,25,45,0.5)]" : "text-slate hover:bg-white/70 hover:text-abyss"
                  }`}
                >
                  <span
                    className={`grid size-7 shrink-0 place-items-center rounded-full font-display text-[0.75rem] font-extrabold tabular-nums ${
                      active ? "bg-cyan text-abyss" : "bg-brand/10 text-brand"
                    }`}
                  >
                    {Number(point.number)}
                  </span>
                  {point.title}
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
