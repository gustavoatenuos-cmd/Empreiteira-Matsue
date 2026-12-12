import type { CalculatorField, LossResult, PoolShape } from "@/types";
import { errorMessage, validateField } from "./validation";

export const TANK_CAPACITY_LITERS = 1000;

type FieldSpec = { id: CalculatorField; label: string; unit: string; unitLabel: string; max: number; placeholder: string };

export const fieldSpecs: Record<CalculatorField, FieldSpec> = {
  comprimento: { id: "comprimento", label: "Comprimento", unit: "m", unitLabel: "metros", max: 100, placeholder: "8" },
  largura: { id: "largura", label: "Largura", unit: "m", unitLabel: "metros", max: 100, placeholder: "4" },
  lado: { id: "lado", label: "Lado", unit: "m", unitLabel: "metros", max: 100, placeholder: "5" },
  diametro: { id: "diametro", label: "Diâmetro", unit: "m", unitLabel: "metros", max: 100, placeholder: "4" },
  area: { id: "area", label: "Área da superfície", unit: "m²", unitLabel: "m²", max: 5000, placeholder: "32" },
  reducao: { id: "reducao", label: "Redução diária do nível", unit: "cm", unitLabel: "cm por dia", max: 100, placeholder: "2" },
};

export const shapeFields: Record<PoolShape, CalculatorField[]> = {
  retangular: ["comprimento", "largura", "reducao"],
  quadrada: ["lado", "reducao"],
  circular: ["diametro", "reducao"],
  irregular: ["area", "reducao"],
};

export const shapeLabels: Record<PoolShape, string> = {
  retangular: "Retangular",
  quadrada: "Quadrada",
  circular: "Circular",
  irregular: "Irregular",
};

/** Área da superfície da água em m². */
export function surfaceArea(shape: PoolShape, values: Partial<Record<CalculatorField, number>>): number {
  switch (shape) {
    case "retangular":
      return (values.comprimento ?? 0) * (values.largura ?? 0);
    case "quadrada":
      return (values.lado ?? 0) * (values.lado ?? 0);
    case "circular": {
      const radius = (values.diametro ?? 0) / 2;
      return Math.PI * radius * radius;
    }
    case "irregular":
      return values.area ?? 0;
  }
}

/**
 * Litros por dia = área (m²) × redução (cm) × 10.
 * 1 m² × 1 cm = 0,01 m³ = 10 litros. A profundidade não entra no cálculo.
 */
export function calculateLoss(area: number, dailyDropCm: number): LossResult | null {
  if (!Number.isFinite(area) || !Number.isFinite(dailyDropCm) || area <= 0 || dailyDropCm <= 0) return null;
  const perDay = area * dailyDropCm * 10;
  const result: LossResult = {
    area,
    dailyDropCm,
    perDay,
    perWeek: perDay * 7,
    perMonth: perDay * 30,
    perYear: perDay * 365,
    monthlyDropCm: dailyDropCm * 30,
    tanksPerMonth: (perDay * 30) / TANK_CAPACITY_LITERS,
  };
  const allFinite = Object.values(result).every((v) => Number.isFinite(v));
  return allFinite ? result : null;
}

export type CalculatorOutcome =
  | { status: "incomplete"; errors: Partial<Record<CalculatorField, string>> }
  | { status: "invalid"; errors: Partial<Record<CalculatorField, string>> }
  | { status: "ok"; result: LossResult };

/** Valida os campos digitados e calcula. Campos vazios não geram erro, apenas resultado incompleto. */
export function evaluateCalculator(shape: PoolShape, raw: Partial<Record<CalculatorField, string>>): CalculatorOutcome {
  const errors: Partial<Record<CalculatorField, string>> = {};
  const values: Partial<Record<CalculatorField, number>> = {};
  let missing = false;

  for (const field of shapeFields[shape]) {
    const spec = fieldSpecs[field];
    const parsed = validateField(raw[field] ?? "", { max: spec.max });
    if (parsed.ok) {
      values[field] = parsed.value;
    } else if (parsed.error === "empty") {
      missing = true;
    } else {
      errors[field] = errorMessage(parsed.error, spec.max, spec.unitLabel);
    }
  }

  if (Object.keys(errors).length > 0) return { status: "invalid", errors };
  if (missing) return { status: "incomplete", errors };

  const result = calculateLoss(surfaceArea(shape, values), values.reducao ?? 0);
  if (!result) return { status: "invalid", errors: { reducao: "Não foi possível calcular com esses valores." } };
  return { status: "ok", result };
}
