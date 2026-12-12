"use client";

import { useEffect, useRef, useState } from "react";

type Props = {
  value: number;
  format: (n: number) => string;
  duration?: number;
  className?: string;
};

function prefersReducedMotion(): boolean {
  try {
    return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  } catch {
    return false;
  }
}

/** Número com transição suave entre valores. O valor final fica disponível para leitores de tela. */
export function AnimatedCounter({ value, format, duration = 700, className }: Props) {
  const safe = Number.isFinite(value) ? value : 0;
  const [display, setDisplay] = useState(safe);
  const fromRef = useRef(safe);
  const frameRef = useRef<number | null>(null);

  useEffect(() => {
    const from = fromRef.current;
    if (from === safe) return;
    if (prefersReducedMotion()) {
      fromRef.current = safe;
      frameRef.current = requestAnimationFrame(() => setDisplay(safe));
      return () => {
        if (frameRef.current) cancelAnimationFrame(frameRef.current);
      };
    }
    const start = performance.now();
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const current = from + (safe - from) * eased;
      fromRef.current = current;
      setDisplay(current);
      if (t < 1) frameRef.current = requestAnimationFrame(tick);
    };
    frameRef.current = requestAnimationFrame(tick);
    return () => {
      if (frameRef.current) cancelAnimationFrame(frameRef.current);
    };
  }, [safe, duration]);

  return (
    <span className={className}>
      <span aria-hidden="true">{format(display)}</span>
      <span className="sr-only">{format(safe)}</span>
    </span>
  );
}
