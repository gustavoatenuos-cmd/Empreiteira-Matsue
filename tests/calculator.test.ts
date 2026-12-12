import { describe, expect, it } from "vitest";
import { calculateLoss, evaluateCalculator, surfaceArea } from "@/lib/calculator";
import { formatLiters, formatNumber } from "@/lib/format";

describe("calculadora de perda de água", () => {
  it("teste obrigatório: piscina 8 x 4 m perdendo 2 cm/dia", () => {
    const outcome = evaluateCalculator("retangular", { comprimento: "8", largura: "4", reducao: "2" });
    expect(outcome.status).toBe("ok");
    if (outcome.status !== "ok") return;
    const r = outcome.result;
    expect(r.area).toBe(32);
    expect(r.perDay).toBe(640);
    expect(r.perWeek).toBe(4480);
    expect(r.perMonth).toBe(19200);
    expect(r.perYear).toBe(233600);
    expect(formatLiters(r.perDay)).toBe("640");
    expect(formatLiters(r.perWeek)).toBe("4.480");
    expect(formatLiters(r.perMonth)).toBe("19.200");
    expect(formatLiters(r.perYear)).toBe("233.600");
    expect(formatNumber(r.tanksPerMonth, 1)).toBe("19,2");
    expect(r.monthlyDropCm).toBe(60);
  });

  it("calcula área de cada formato", () => {
    expect(surfaceArea("retangular", { comprimento: 10, largura: 5 })).toBe(50);
    expect(surfaceArea("quadrada", { lado: 6 })).toBe(36);
    expect(surfaceArea("circular", { diametro: 4 })).toBeCloseTo(Math.PI * 4, 10);
    expect(surfaceArea("irregular", { area: 27.5 })).toBe(27.5);
  });

  it("aceita vírgula decimal e formato irregular", () => {
    const outcome = evaluateCalculator("irregular", { area: "27,5", reducao: "1,5" });
    expect(outcome.status).toBe("ok");
    if (outcome.status === "ok") expect(outcome.result.perDay).toBeCloseTo(412.5, 10);
  });

  it("piscina circular de 4 m com 1 cm/dia", () => {
    const outcome = evaluateCalculator("circular", { diametro: "4", reducao: "1" });
    expect(outcome.status).toBe("ok");
    if (outcome.status === "ok") {
      expect(outcome.result.perDay).toBeCloseTo(125.66, 2);
      expect(formatLiters(outcome.result.perDay)).toBe("126");
    }
  });

  it("não depende da profundidade (não existe campo de profundidade)", () => {
    const outcome = evaluateCalculator("quadrada", { lado: "5", reducao: "2", profundidade: "1,4" } as never);
    expect(outcome.status).toBe("ok");
    if (outcome.status === "ok") expect(outcome.result.perDay).toBe(500);
  });

  it("campos vazios resultam em estado incompleto, sem erro", () => {
    const outcome = evaluateCalculator("retangular", { comprimento: "8", largura: "", reducao: "2" });
    expect(outcome.status).toBe("incomplete");
    if (outcome.status === "incomplete") expect(outcome.errors).toEqual({});
  });

  it("rejeita negativos, zero, texto e valores absurdos", () => {
    const negative = evaluateCalculator("retangular", { comprimento: "-8", largura: "4", reducao: "2" });
    expect(negative.status).toBe("invalid");
    if (negative.status === "invalid") expect(negative.errors.comprimento).toMatch(/negativo/);

    const zero = evaluateCalculator("retangular", { comprimento: "8", largura: "4", reducao: "0" });
    expect(zero.status).toBe("invalid");

    const text = evaluateCalculator("quadrada", { lado: "abc", reducao: "2" });
    expect(text.status).toBe("invalid");

    const huge = evaluateCalculator("quadrada", { lado: "5", reducao: "500" });
    expect(huge.status).toBe("invalid");
  });

  it("nunca retorna NaN ou Infinity", () => {
    expect(calculateLoss(Number.NaN, 2)).toBeNull();
    expect(calculateLoss(Number.POSITIVE_INFINITY, 2)).toBeNull();
    expect(calculateLoss(32, 0)).toBeNull();
    expect(formatLiters(Number.NaN)).toBe("0");
    expect(formatNumber(Number.POSITIVE_INFINITY)).toBe("0");
  });
});
