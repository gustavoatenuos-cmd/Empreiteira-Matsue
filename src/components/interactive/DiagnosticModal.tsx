"use client";

import { useEffect, useId, useRef, useState } from "react";
import { ArrowLeft, Check, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { track } from "@/lib/analytics";
import { diagnosticMessage, whatsappMessages, type DiagnosticAnswers } from "@/lib/whatsapp";

const POOL_TYPES = ["Fibra", "Vinil", "Alvenaria", "Outro", "Não sei informar"];
const SIGNS = ["Nível da água baixando", "Reposição frequente", "Conta de água aumentando", "Infiltração", "Outro problema"];
const DURATIONS = ["Nos últimos dias", "Há algumas semanas", "Há mais de um mês", "Não sei informar"];
const TOTAL_STEPS = 4;

const empty: DiagnosticAnswers = { poolType: null, signs: [], duration: null, city: "" };

type Props = { open: boolean; source: string; onClose: () => void };

export function DiagnosticModal({ open, source, onClose }: Props) {
  const [step, setStep] = useState(1);
  const [answers, setAnswers] = useState<DiagnosticAnswers>(empty);
  const dialogRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLHeadingElement>(null);
  const titleId = useId();
  const stepTitleId = useId();

  useEffect(() => {
    if (!open) return;
    track("diagnostic_start", { section: "pre_diagnostico", button: source });
    const previousFocus = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    headingRef.current?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== "Tab" || !dialogRef.current) return;
      const items = Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>('a[href], button:not([disabled]), input:not([disabled]), [tabindex="0"]'),
      ).filter((el) => el.offsetParent !== null);
      const first = items[0];
      const last = items[items.length - 1];
      if (!first || !last) return;
      if (event.shiftKey && (document.activeElement === first || document.activeElement === headingRef.current)) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus?.();
    };
  }, [open, source, onClose]);

  if (!open) return null;

  const goTo = (next: number) => {
    setStep(next);
    if (next > step) track("diagnostic_step", { section: "pre_diagnostico", button: `etapa_${step}`, step: next });
    requestAnimationFrame(() => headingRef.current?.focus());
  };

  const toggleSign = (sign: string) =>
    setAnswers((a) => ({ ...a, signs: a.signs.includes(sign) ? a.signs.filter((s) => s !== sign) : [...a.signs, sign] }));

  const progress = (step / TOTAL_STEPS) * 100;

  return (
    <div className="fixed inset-0 z-[90] flex items-end justify-center sm:items-center sm:p-6">
      <div className="absolute inset-0 bg-abyss/70 backdrop-blur-[2px]" onClick={onClose} aria-hidden="true" />
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="relative flex max-h-[92svh] w-full max-w-xl flex-col overflow-hidden rounded-t-3xl bg-white shadow-[0_30px_80px_-20px_rgba(6,25,45,0.6)] sm:rounded-3xl"
      >
        <div className="flex items-start justify-between gap-4 border-b border-line px-6 pt-6 pb-5 sm:px-8">
          <div>
            <p className="eyebrow">Pré-diagnóstico</p>
            <h2 id={titleId} className="mt-2 text-[1.375rem] leading-tight font-extrabold tracking-[-0.02em] sm:text-2xl">
              Conte o que está acontecendo com sua piscina.
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="grid size-11 shrink-0 place-items-center rounded-xl border border-abyss/12 text-abyss hover:bg-mist"
            aria-label="Fechar pré-diagnóstico"
          >
            <X size={20} aria-hidden="true" />
          </button>
        </div>

        <div className="px-6 pt-5 sm:px-8">
          <div className="flex items-center justify-between text-[0.8125rem] font-medium text-slate">
            <span>
              Etapa {step} de {TOTAL_STEPS}
            </span>
            <span>Leva menos de 1 minuto</span>
          </div>
          <div
            className="mt-2 h-1.5 overflow-hidden rounded-full bg-mist"
            role="progressbar"
            aria-valuemin={1}
            aria-valuemax={TOTAL_STEPS}
            aria-valuenow={step}
            aria-label="Progresso do pré-diagnóstico"
          >
            <div className="h-full rounded-full bg-gradient-to-r from-brand to-cyan transition-[width] duration-500 ease-out" style={{ width: `${progress}%` }} />
          </div>
        </div>

        <div className="min-h-0 flex-1 overflow-y-auto px-6 pt-6 pb-4 sm:px-8">
          <fieldset aria-labelledby={stepTitleId}>
            <h3 id={stepTitleId} ref={headingRef} tabIndex={-1} className="text-lg font-bold tracking-[-0.01em] outline-none">
              {step === 1 && "Qual é o tipo da sua piscina?"}
              {step === 2 && "O que você percebeu?"}
              {step === 3 && "Há quanto tempo percebe esse problema?"}
              {step === 4 && "Em qual cidade está localizada a piscina?"}
            </h3>
            {step === 2 ? <p className="mt-1 text-sm text-slate">Você pode marcar mais de uma opção.</p> : null}

            <div className="mt-4 grid gap-2.5">
              {step === 1 &&
                POOL_TYPES.map((option) => (
                  <Choice
                    key={option}
                    type="radio"
                    name="tipo"
                    label={option}
                    checked={answers.poolType === option}
                    onChange={() => setAnswers((a) => ({ ...a, poolType: option }))}
                  />
                ))}
              {step === 2 &&
                SIGNS.map((option) => (
                  <Choice key={option} type="checkbox" name="sinais" label={option} checked={answers.signs.includes(option)} onChange={() => toggleSign(option)} />
                ))}
              {step === 3 &&
                DURATIONS.map((option) => (
                  <Choice
                    key={option}
                    type="radio"
                    name="tempo"
                    label={option}
                    checked={answers.duration === option}
                    onChange={() => setAnswers((a) => ({ ...a, duration: option }))}
                  />
                ))}
              {step === 4 && (
                <div>
                  <label htmlFor="diag-cidade" className="text-sm font-semibold text-abyss">
                    Cidade
                  </label>
                  <input
                    id="diag-cidade"
                    type="text"
                    inputMode="text"
                    autoComplete="address-level2"
                    enterKeyHint="send"
                    maxLength={80}
                    value={answers.city}
                    onChange={(e) => setAnswers((a) => ({ ...a, city: e.target.value }))}
                    placeholder="Ex.: nome da cidade e estado"
                    className="mt-2 block min-h-12 w-full rounded-xl border border-abyss/15 bg-white px-4 text-base text-abyss placeholder:text-slate/70 focus:border-brand focus:ring-2 focus:ring-brand/20 focus:outline-none"
                  />
                  <p className="mt-3 text-sm text-slate">
                    Suas respostas viram uma mensagem organizada no WhatsApp. Nada é armazenado neste site, e isto não é um diagnóstico automático.
                  </p>
                </div>
              )}
            </div>
          </fieldset>
        </div>

        <div className="border-t border-line px-6 pt-4 pb-[max(1rem,env(safe-area-inset-bottom))] sm:px-8 sm:pb-6">
          <div className="flex items-center gap-3">
            {step > 1 ? (
              <Button variant="outline-dark" onClick={() => goTo(step - 1)} aria-label="Voltar para a etapa anterior" className="!px-3.5">
                <ArrowLeft size={18} aria-hidden="true" />
              </Button>
            ) : null}
            {step < TOTAL_STEPS ? (
              <Button className="flex-1" onClick={() => goTo(step + 1)}>
                Continuar
              </Button>
            ) : (
              <WhatsAppButton
                message={diagnosticMessage(answers)}
                section="pre_diagnostico"
                trackLabel="Enviar informações pelo WhatsApp"
                className="flex-1"
                onClick={() => {
                  track("diagnostic_complete", { section: "pre_diagnostico", button: "enviar", step: TOTAL_STEPS });
                  onClose();
                  setStep(1);
                  setAnswers(empty);
                }}
              >
                Enviar informações pelo WhatsApp
              </WhatsAppButton>
            )}
          </div>
          <p className="mt-3 text-center text-[0.8125rem] text-slate">
            Prefere falar direto?{" "}
            <WhatsAppButton
              message={whatsappMessages.floating}
              section="pre_diagnostico_direto"
              trackLabel="Falar direto no WhatsApp"
              variant="ghost-dark"
              icon={false}
              className="!inline !min-h-0 !p-0 !font-sans !text-[0.8125rem] !font-semibold"
            >
              Abrir o WhatsApp agora
            </WhatsAppButton>
          </p>
        </div>
      </div>
    </div>
  );
}

function Choice({
  type,
  name,
  label,
  checked,
  onChange,
}: {
  type: "radio" | "checkbox";
  name: string;
  label: string;
  checked: boolean;
  onChange: () => void;
}) {
  return (
    <label
      className={`flex min-h-13 cursor-pointer items-center gap-3.5 rounded-xl border px-4 py-3 text-[0.9875rem] transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-tech ${
        checked ? "border-brand bg-brand/[0.06] font-semibold text-abyss" : "border-abyss/12 text-abyss hover:border-brand/40"
      }`}
    >
      <input type={type} name={name} checked={checked} onChange={onChange} className="sr-only" />
      <span
        aria-hidden="true"
        className={`grid size-5 shrink-0 place-items-center border transition-colors ${type === "radio" ? "rounded-full" : "rounded-md"} ${
          checked ? "border-brand bg-brand text-white" : "border-abyss/25 bg-white"
        }`}
      >
        {checked ? <Check size={13} strokeWidth={3} /> : null}
      </span>
      {label}
    </label>
  );
}
