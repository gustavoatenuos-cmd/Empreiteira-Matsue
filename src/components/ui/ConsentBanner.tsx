"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { analyticsConfig, hasTracking, usesGtm } from "@/config/analytics";
import { CONSENT_EVENT, OPEN_CONSENT_EVENT, readConsent, saveConsent } from "@/lib/consent";
import type { ConsentState } from "@/types";
import { Button } from "./Button";

/**
 * Aviso de cookies (LGPD). Só aparece quando há alguma ferramenta de rastreamento configurada.
 * Nenhum script de analytics ou marketing é carregado antes do consentimento.
 */
export function ConsentBanner() {
  const [open, setOpen] = useState(false);
  const [custom, setCustom] = useState(false);
  const [prefs, setPrefs] = useState<ConsentState>({ analytics: false, marketing: false });

  useEffect(() => {
    if (!hasTracking) return;
    const stored = readConsent();
    const frame = requestAnimationFrame(() => {
      if (!stored) setOpen(true);
      else setPrefs(stored);
    });
    const onOpen = () => {
      setPrefs(readConsent() ?? { analytics: false, marketing: false });
      setCustom(true);
      setOpen(true);
    };
    window.addEventListener(OPEN_CONSENT_EVENT, onOpen);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener(OPEN_CONSENT_EVENT, onOpen);
    };
  }, []);

  if (!hasTracking || !open) return null;

  const hasMarketingTools = usesGtm || Boolean(analyticsConfig.googleAdsId || analyticsConfig.metaPixelId);
  const decide = (state: ConsentState) => {
    saveConsent(state);
    setOpen(false);
    setCustom(false);
  };

  return (
    <section
      aria-label="Preferências de cookies"
      className="fixed inset-x-3 bottom-[5.5rem] z-[65] mx-auto max-w-xl rounded-2xl border border-line bg-white p-5 text-[0.9rem] text-slate shadow-[0_24px_60px_-20px_rgba(6,25,45,0.45)] md:bottom-6 md:left-6 md:mx-0 md:max-w-md"
    >
      <p className="font-display text-base font-bold text-abyss">Sua privacidade</p>
      <p className="mt-2 leading-relaxed">
        Usamos cookies para medir o desempenho do site e das nossas campanhas, somente com a sua autorização.{" "}
        <Link href="/politica-de-privacidade" className="text-brand underline underline-offset-2">
          Política de privacidade
        </Link>
        .
      </p>

      {custom ? (
        <fieldset className="mt-4 grid gap-3">
          <legend className="sr-only">Escolha os cookies</legend>
          <label className="flex items-start gap-3">
            <input
              type="checkbox"
              className="mt-1 size-4 accent-brand"
              checked={prefs.analytics}
              onChange={(e) => setPrefs((p) => ({ ...p, analytics: e.target.checked }))}
            />
            <span>
              <span className="font-semibold text-abyss">Medição:</span> estatísticas de visita e uso do site.
            </span>
          </label>
          {hasMarketingTools ? (
            <label className="flex items-start gap-3">
              <input
                type="checkbox"
                className="mt-1 size-4 accent-brand"
                checked={prefs.marketing}
                onChange={(e) => setPrefs((p) => ({ ...p, marketing: e.target.checked }))}
              />
              <span>
                <span className="font-semibold text-abyss">Marketing:</span> mensuração de anúncios (Google e Meta).
              </span>
            </label>
          ) : null}
        </fieldset>
      ) : null}

      <div className="mt-4 flex flex-wrap gap-2">
        {custom ? (
          <Button size="sm" onClick={() => decide(prefs)}>
            Salvar escolhas
          </Button>
        ) : (
          <>
            <Button size="sm" onClick={() => decide({ analytics: true, marketing: true })}>
              Aceitar
            </Button>
            <Button size="sm" variant="outline-dark" onClick={() => decide({ analytics: false, marketing: false })}>
              Recusar
            </Button>
            <Button size="sm" variant="ghost-dark" onClick={() => setCustom(true)}>
              Personalizar
            </Button>
          </>
        )}
      </div>
    </section>
  );
}

export function ConsentPreferencesLink() {
  return (
    <button
      type="button"
      className="inline-flex min-h-10 items-center transition-colors hover:text-white"
      onClick={() => window.dispatchEvent(new Event(OPEN_CONSENT_EVENT))}
    >
      Preferências de cookies
    </button>
  );
}

/** Lê o consentimento atual e acompanha mudanças. */
export function useConsent(): ConsentState | null {
  const [state, setState] = useState<ConsentState | null>(null);
  useEffect(() => {
    const frame = requestAnimationFrame(() => setState(readConsent()));
    const onChange = (event: Event) => setState((event as CustomEvent<ConsentState>).detail);
    window.addEventListener(CONSENT_EVENT, onChange);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener(CONSENT_EVENT, onChange);
    };
  }, []);
  return state;
}
