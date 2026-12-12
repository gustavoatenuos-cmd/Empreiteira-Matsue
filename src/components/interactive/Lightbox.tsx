"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { PortfolioMedia } from "@/types";

type Props = {
  items: { media: PortfolioMedia; caption: string }[];
  index: number;
  onIndexChange: (index: number) => void;
  onClose: () => void;
};

/** Lightbox acessível: teclado (setas/Esc), toque (deslizar) e vídeo sob demanda. */
export function Lightbox({ items, index, onIndexChange, onClose }: Props) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const touchStart = useRef<number | null>(null);
  const current = items[index];
  const go = (delta: number) => onIndexChange((index + delta + items.length) % items.length);

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = overflow;
      previous?.focus?.();
    };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onIndexChange((index + 1) % items.length);
      if (e.key === "ArrowLeft") onIndexChange((index - 1 + items.length) % items.length);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [index, items.length, onClose, onIndexChange]);

  if (!current) return null;
  const { media, caption } = current;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Mídia ${index + 1} de ${items.length}`}
      className="fixed inset-0 z-[95] flex flex-col bg-abyss/95 text-white"
      onTouchStart={(e) => (touchStart.current = e.touches[0]?.clientX ?? null)}
      onTouchEnd={(e) => {
        const start = touchStart.current;
        const end = e.changedTouches[0]?.clientX;
        if (start == null || end == null) return;
        if (Math.abs(end - start) > 50) go(end < start ? 1 : -1);
        touchStart.current = null;
      }}
    >
      <div className="flex items-center justify-between px-4 py-3 sm:px-6">
        <p className="text-sm text-white/70 tabular-nums">
          {index + 1} / {items.length}
        </p>
        <button ref={closeRef} type="button" onClick={onClose} className="grid size-11 place-items-center rounded-xl hover:bg-white/10" aria-label="Fechar">
          <X size={22} aria-hidden="true" />
        </button>
      </div>
      <div className="relative min-h-0 flex-1 px-4 sm:px-16">
        {media.type === "image" ? (
          <Image src={media.src} alt={media.alt} fill sizes="100vw" className="object-contain" />
        ) : (
          <video
            key={media.src}
            src={media.src}
            poster={media.poster}
            controls
            playsInline
            preload="none"
            className="mx-auto h-full max-h-full w-auto max-w-full"
            aria-label={media.alt}
          />
        )}
        {items.length > 1 ? (
          <>
            <button
              type="button"
              onClick={() => go(-1)}
              className="absolute top-1/2 left-2 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 hover:bg-white/20"
              aria-label="Anterior"
            >
              <ChevronLeft size={24} aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              className="absolute top-1/2 right-2 grid size-12 -translate-y-1/2 place-items-center rounded-full bg-white/10 hover:bg-white/20"
              aria-label="Próxima"
            >
              <ChevronRight size={24} aria-hidden="true" />
            </button>
          </>
        ) : null}
      </div>
      {caption ? <p className="px-6 py-4 text-center text-sm text-white/80">{caption}</p> : null}
    </div>
  );
}
