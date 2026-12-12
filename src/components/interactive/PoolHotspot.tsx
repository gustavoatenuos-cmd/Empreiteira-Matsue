"use client";

import type { PoolPoint } from "@/types";

type Props = {
  point: PoolPoint;
  left: number;
  top: number;
  selected: boolean;
  onSelect: () => void;
};

/** Ponto interativo sobre a ilustração: área de toque de 44px, número visível e pulso de localização. */
export function PoolHotspot({ point, left, top, selected, onSelect }: Props) {
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={selected}
      aria-label={`${Number(point.number)}. ${point.title}`}
      className="group absolute grid size-11 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full focus-visible:outline-offset-0"
      style={{ left: `${left}%`, top: `${top}%` }}
    >
      {selected ? (
        <span aria-hidden="true" className="absolute inset-0 animate-ripple rounded-full border-2 border-cyan" />
      ) : (
        <span aria-hidden="true" className="motion-safe-only absolute inset-1.5 animate-pin-pulse rounded-full bg-brand/20" />
      )}
      <span
        aria-hidden="true"
        className={`relative grid size-7 place-items-center rounded-full font-display text-[0.75rem] font-extrabold tabular-nums shadow-[0_4px_14px_-4px_rgba(6,25,45,0.6)] ring-2 transition-[background-color,transform] duration-200 group-hover:scale-110 ${
          selected ? "scale-110 bg-cyan text-abyss ring-white" : "bg-brand text-white ring-white"
        }`}
      >
        {Number(point.number)}
      </span>
    </button>
  );
}
