"use client";

import { useSyncExternalStore } from "react";

const subscribe = () => () => {};

/** Ano atual no navegador; no HTML estático, o ano da geração da página. */
export function CurrentYear({ fallback }: { fallback: number }) {
  const year = useSyncExternalStore(
    subscribe,
    () => new Date().getFullYear(),
    () => fallback,
  );
  return <>{year}</>;
}
