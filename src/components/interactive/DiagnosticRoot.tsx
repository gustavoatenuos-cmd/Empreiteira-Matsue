"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useState } from "react";
import { OPEN_DIAGNOSTIC_EVENT } from "@/lib/events";

const DiagnosticModal = dynamic(() => import("./DiagnosticModal").then((m) => m.DiagnosticModal), { ssr: false });

/** Carrega o pré-diagnóstico sob demanda, quando algum botão pede para abri-lo. */
export function DiagnosticRoot() {
  const [state, setState] = useState<{ open: boolean; source: string; loaded: boolean }>({ open: false, source: "", loaded: false });

  useEffect(() => {
    const onOpen = (event: Event) => {
      const source = (event as CustomEvent<string>).detail || "site";
      setState({ open: true, source, loaded: true });
    };
    window.addEventListener(OPEN_DIAGNOSTIC_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_DIAGNOSTIC_EVENT, onOpen);
  }, []);

  const close = useCallback(() => setState((s) => ({ ...s, open: false })), []);

  if (!state.loaded) return null;
  return <DiagnosticModal open={state.open} source={state.source} onClose={close} />;
}
