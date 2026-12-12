"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { Info, RotateCcw } from "lucide-react";
import { AnimatedCounter } from "@/components/ui/AnimatedCounter";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { WaterLevel } from "@/components/interactive/WaterLevel";
import { sectionIds } from "@/config/navigation";
import { track, trackOnce } from "@/lib/analytics";
import { evaluateCalculator, fieldSpecs, shapeFields, shapeLabels } from "@/lib/calculator";
import { formatLiters, formatNumber } from "@/lib/format";
import { sanitizeDecimalInput } from "@/lib/validation";
import { calculatorMessage, describeTanks } from "@/lib/whatsapp";
import type { CalculatorField, PoolShape } from "@/types";

const SHAPES: PoolShape[] = ["retangular", "quadrada", "circular", "irregular"];

function ShapeGlyph({ shape }: { shape: PoolShape }) {
  const common = { fill: "none", stroke: "currentColor", strokeWidth: 1.6 } as const;
  return (
    <svg width="34" height="24" viewBox="0 0 34 24" aria-hidden="true">
      {shape === "retangular" && <rect x="2" y="5" width="30" height="14" rx="2.5" {...common} />}
      {shape === "quadrada" && <rect x="7" y="2" width="20" height="20" rx="2.5" {...common} />}
      {shape === "circular" && <circle cx="17" cy="12" r="10" {...common} />}
      {shape === "irregular" && (
        <path d="M5 9c1.5-5 9-6 12-3s6 1 9-.5 7 3.2 5 7.8-6 7.6-11 6.3-7.2-3.2-10.6-2.6S3.6 13.5 5 9z" {...common} />
      )}
    </svg>
  );
}

const indicators = [
  { key: "perDay", label: "Por dia" },
  { key: "perWeek", label: "Por semana" },
  { key: "perMonth", label: "Por mês" },
  { key: "perYear", label: "Por ano" },
] as const;

export function WaterCalculator() {
  const [shape, setShape] = useState<PoolShape>("retangular");
  const [values, setValues] = useState<Partial<Record<CalculatorField, string>>>({});
  const [touched, setTouched] = useState<Partial<Record<CalculatorField, boolean>>>({});
  const baseId = useId();
  const completeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const lastCompleted = useRef<string>("");

  const outcome = useMemo(() => evaluateCalculator(shape, values), [shape, values]);
  const result = outcome.status === "ok" ? outcome.result : null;

  useEffect(() => {
    if (completeTimer.current) clearTimeout(completeTimer.current);
    if (!result) return;
    const key = `${shape}:${result.perDay.toFixed(2)}`;
    completeTimer.current = setTimeout(() => {
      if (lastCompleted.current === key) return;
      lastCompleted.current = key;
      track("calculator_complete", {
        section: "calculadora",
        button: "resultado",
        pool_shape: shape,
        liters_per_day: Math.round(result.perDay),
      });
    }, 1500);
    return () => {
      if (completeTimer.current) clearTimeout(completeTimer.current);
    };
  }, [result, shape]);

  const update = (field: CalculatorField, raw: string) => {
    trackOnce("calculator_start", { section: "calculadora", button: "primeiro_campo" });
    setValues((v) => ({ ...v, [field]: sanitizeDecimalInput(raw) }));
  };

  const reset = () => {
    setValues({});
    setTouched({});
    lastCompleted.current = "";
  };

  const errors = outcome.status === "invalid" ? outcome.errors : {};

  return (
    <section
      id={sectionIds.calculadora}
      aria-labelledby="calculadora-titulo"
      className="on-dark relative overflow-hidden bg-abyss py-20 text-white lg:py-28"
    >
      <div className="water-caustics pointer-events-none absolute inset-0 bg-[size:520px_520px] opacity-[0.05]" aria-hidden="true" />
      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(50%_60%_at_100%_0%,rgba(0,140,255,0.22),transparent_70%),radial-gradient(40%_50%_at_0%_100%,rgba(0,200,232,0.12),transparent_70%)]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-[1280px] px-5 sm:px-8 lg:px-10">
        <div className="max-w-2xl">
          <p className="eyebrow">Simulador gratuito</p>
          <h2 id="calculadora-titulo" className="mt-4 text-[clamp(1.875rem,2.2vw+1.1rem,2.875rem)] leading-[1.08] font-extrabold tracking-[-0.025em] text-white">
            Quanto de água sua piscina pode estar perdendo?
          </h2>
          <p className="mt-5 text-[1.0625rem] leading-relaxed text-white/72">
            Informe as medidas da sua piscina e descubra uma estimativa do volume de água perdido.
          </p>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-14">
          {/* Formulário */}
          <form className="self-start" noValidate onSubmit={(e) => e.preventDefault()} aria-describedby={`${baseId}-aviso`}>
            <fieldset>
              <legend className="font-display text-[0.9375rem] font-bold text-white">Formato da piscina</legend>
              <div className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {SHAPES.map((s) => (
                  <label
                    key={s}
                    className={`flex min-h-[84px] cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border px-2 py-3 text-[0.875rem] font-semibold transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-cyan ${
                      shape === s
                        ? "border-cyan bg-cyan/[0.12] text-white"
                        : "border-white/15 bg-white/[0.03] text-white/75 hover:border-white/35 hover:text-white"
                    }`}
                  >
                    <input
                      type="radio"
                      name="formato"
                      value={s}
                      checked={shape === s}
                      onChange={() => {
                        setShape(s);
                        trackOnce("calculator_start", { section: "calculadora", button: "formato" });
                      }}
                      className="sr-only"
                    />
                    <span className={shape === s ? "text-cyan" : ""}>
                      <ShapeGlyph shape={s} />
                    </span>
                    {shapeLabels[s]}
                  </label>
                ))}
              </div>
              {shape === "irregular" ? (
                <p className="mt-3 text-[0.875rem] text-white/60">Para formatos irregulares, informe a área da superfície da água, se você souber.</p>
              ) : null}
            </fieldset>

            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              {shapeFields[shape].map((field) => {
                const spec = fieldSpecs[field];
                const id = `${baseId}-${field}`;
                const showError = Boolean(errors[field]) && (touched[field] || (values[field] ?? "") !== "");
                const isFull = field === "reducao" || shapeFields[shape].length === 2;
                return (
                  <div key={field} className={isFull ? "sm:col-span-2" : ""}>
                    <label htmlFor={id} className="block text-[0.9375rem] font-semibold text-white">
                      {spec.label}
                      <span className="font-normal text-white/60"> ({spec.unitLabel})</span>
                    </label>
                    <div className="relative mt-2">
                      <input
                        id={id}
                        name={field}
                        type="text"
                        inputMode="decimal"
                        autoComplete="off"
                        enterKeyHint="next"
                        placeholder={`Ex.: ${spec.placeholder}`}
                        value={values[field] ?? ""}
                        onChange={(e) => update(field, e.target.value)}
                        onBlur={() => setTouched((t) => ({ ...t, [field]: true }))}
                        aria-invalid={showError || undefined}
                        aria-describedby={showError ? `${id}-erro` : undefined}
                        className={`block min-h-13 w-full rounded-xl border bg-white/[0.06] py-3 pr-14 pl-4 text-[1.0625rem] text-white tabular-nums transition-colors placeholder:text-white/35 focus:bg-white/[0.09] focus:outline-none ${
                          showError ? "border-[#ff9c9c]" : "border-white/18 focus:border-cyan"
                        }`}
                      />
                      <span className="pointer-events-none absolute inset-y-0 right-4 flex items-center text-[0.9375rem] text-white/55">{spec.unit}</span>
                    </div>
                    {showError ? (
                      <p id={`${id}-erro`} className="mt-2 text-[0.875rem] text-[#ffb0b0]">
                        {errors[field]}
                      </p>
                    ) : null}
                  </div>
                );
              })}
            </div>

            <p className="mt-5 text-[0.875rem] leading-relaxed text-white/60">
              Dica: marque o nível da água na parede ou no skimmer e meça quantos centímetros ele baixou em 24 horas.
            </p>

            <button
              type="button"
              onClick={reset}
              className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-lg px-1 text-[0.9375rem] font-semibold text-white/75 underline-offset-4 hover:text-white hover:underline"
            >
              <RotateCcw size={16} aria-hidden="true" />
              Limpar dados
            </button>
          </form>

          {/* Resultado */}
          <div className="rounded-3xl bg-white p-6 text-abyss shadow-[0_40px_90px_-40px_rgba(0,0,0,0.8)] sm:p-8">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h3 className="text-[1.125rem] font-bold tracking-[-0.01em]">Estimativa de perda de água</h3>
              {result ? (
                <p className="text-[0.875rem] text-slate">
                  Superfície: <span className="font-semibold text-abyss tabular-nums">{formatNumber(result.area, 2)} m²</span>
                </p>
              ) : null}
            </div>

            <div aria-live="polite" className="sr-only">
              {result
                ? `Perda estimada: ${formatLiters(result.perDay)} litros por dia, ${formatLiters(result.perWeek)} por semana, ${formatLiters(result.perMonth)} por mês e ${formatLiters(result.perYear)} por ano.`
                : ""}
            </div>

            <dl className="mt-6 grid grid-cols-2 border-t border-line sm:grid-cols-4">
              {indicators.map((item, index) => (
                <div
                  key={item.key}
                  className={`border-b border-line py-5 sm:border-b-0 ${index % 2 === 0 ? "border-r pr-4" : "pl-4"} sm:border-r sm:px-4 ${
                    index === 0 ? "sm:pl-0" : ""
                  } ${index === 3 ? "sm:border-r-0" : ""}`}
                >
                  <dt className="text-[0.8125rem] font-medium text-slate">{item.label}</dt>
                  <dd className="mt-1.5">
                    {result ? (
                      <AnimatedCounter
                        value={result[item.key]}
                        format={formatLiters}
                        className={`block font-display leading-none font-extrabold tracking-[-0.03em] tabular-nums ${
                          index === 0 ? "text-[clamp(1.75rem,2.4vw+0.8rem,2.5rem)] text-brand" : "text-[clamp(1.375rem,1.6vw+0.7rem,1.875rem)]"
                        }`}
                      />
                    ) : (
                      <span className="block font-display text-[1.75rem] leading-none font-extrabold text-abyss/20">—</span>
                    )}
                    <span className="mt-1 block text-[0.8125rem] text-slate">litros</span>
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-6 grid items-center gap-6 sm:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
              <WaterLevel monthlyDropCm={result ? result.monthlyDropCm : null} />
              <div>
                {result ? (
                  <>
                    <TankRow tanks={result.tanksPerMonth} />
                    <p className="mt-3 text-[0.9375rem] leading-relaxed text-abyss">{describeTanks(result.tanksPerMonth)}</p>
                  </>
                ) : (
                  <p className="text-[0.9375rem] leading-relaxed text-slate">
                    Preencha as medidas e a redução diária do nível para ver quantos litros isso representa.
                  </p>
                )}
              </div>
            </div>

            <div className="mt-7">
              <WhatsAppButton
                message={result ? calculatorMessage(result) : ""}
                section="calculadora"
                trackLabel="Quero descobrir a causa dessa perda"
                size="lg"
                className="w-full"
                disabled={!result}
                disabledHint="Preencha as medidas para enviar sua simulação pelo WhatsApp."
                extraParams={result ? { liters_per_day: Math.round(result.perDay) } : undefined}
              >
                Quero descobrir a causa dessa perda
              </WhatsAppButton>
            </div>

            <p id={`${baseId}-aviso`} className="mt-5 flex gap-2.5 rounded-xl bg-mist p-4 text-[0.8125rem] leading-relaxed text-slate">
              <Info size={16} className="mt-0.5 shrink-0 text-brand" aria-hidden="true" />
              <span>
                Esta simulação estima a redução do volume de água com base nas medidas informadas. Evaporação, uso, chuvas e outros fatores podem
                influenciar o nível. O resultado não confirma a existência de vazamento.
              </span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function TankRow({ tanks }: { tanks: number }) {
  const MAX = 20;
  const whole = Math.floor(tanks);
  const partial = tanks - whole;
  const count = Math.min(Math.ceil(tanks), MAX);
  const overflow = Math.ceil(tanks) - MAX;
  return (
    <div className="flex flex-wrap items-end gap-1.5" aria-hidden="true">
      {Array.from({ length: count }, (_, i) => {
        const fill = i < whole ? 1 : partial;
        return (
          <svg key={i} width="16" height="20" viewBox="0 0 16 20">
            <defs>
              <clipPath id={`tank-${i}`}>
                <rect x="1.5" y={3 + 15.5 * (1 - fill)} width="13" height={15.5 * fill} />
              </clipPath>
            </defs>
            <rect x="1.5" y="3" width="13" height="15.5" rx="2.5" fill="#F3F7FA" stroke="#9FB4C6" strokeWidth="1.2" />
            <rect x="1.5" y="3" width="13" height="15.5" rx="2.5" fill="#0A8FD0" clipPath={`url(#tank-${i})`} />
            <rect x="4" y="0.8" width="8" height="2.4" rx="1" fill="#9FB4C6" />
          </svg>
        );
      })}
      {overflow > 0 ? <span className="ml-1 text-[0.8125rem] font-semibold text-slate">+{overflow}</span> : null}
    </div>
  );
}
