import { describe, expect, it } from "vitest";
import { evaluateCalculator } from "@/lib/calculator";
import {
  buildWhatsAppUrl,
  calculatorMessage,
  describeTanks,
  diagnosticMessage,
  normalizeWhatsAppNumber,
  poolPointMessage,
  whatsappMessages,
} from "@/lib/whatsapp";

describe("número do WhatsApp", () => {
  it("normaliza números brasileiros", () => {
    expect(normalizeWhatsAppNumber("(43) 99999-1234")).toBe("5543999991234");
    expect(normalizeWhatsAppNumber("+55 43 99999-1234")).toBe("5543999991234");
    expect(normalizeWhatsAppNumber("4333331234")).toBe("554333331234");
  });

  it("recusa números vazios ou inválidos", () => {
    expect(normalizeWhatsAppNumber("")).toBeNull();
    expect(normalizeWhatsAppNumber(undefined)).toBeNull();
    expect(normalizeWhatsAppNumber("123")).toBeNull();
    expect(normalizeWhatsAppNumber("55123")).toBeNull();
  });

  it("não gera link sem número configurado", () => {
    expect(buildWhatsAppUrl("Olá", "")).toBeNull();
  });

  it("gera link wa.me com mensagem codificada", () => {
    const url = buildWhatsAppUrl("Olá! Teste & 100% água?", "43999991234");
    expect(url).toBe(`https://wa.me/5543999991234?text=${encodeURIComponent("Olá! Teste & 100% água?")}`);
    const decoded = new URL(url ?? "").searchParams.get("text");
    expect(decoded).toBe("Olá! Teste & 100% água?");
  });
});

describe("mensagens", () => {
  it("mensagem da calculadora usa os valores reais", () => {
    const outcome = evaluateCalculator("retangular", { comprimento: "8", largura: "4", reducao: "2" });
    if (outcome.status !== "ok") throw new Error("cálculo deveria ser válido");
    const msg = calculatorMessage(outcome.result);
    expect(msg).toContain("redução estimada de 640 litros por dia");
    expect(msg).toContain("19.200 litros por mês");
    expect(describeTanks(outcome.result.tanksPerMonth)).toBe(
      "Essa redução equivale a aproximadamente 19,2 caixas de água de 1.000 litros por mês.",
    );
  });

  it("mensagem do pré-diagnóstico organiza todas as respostas", () => {
    const msg = diagnosticMessage({
      poolType: "Vinil",
      signs: ["Nível da água baixando", "Conta de água aumentando"],
      duration: "Há algumas semanas",
      city: "  Londrina   PR ",
    });
    expect(msg).toContain("• Tipo de piscina: Vinil");
    expect(msg).toContain("• O que percebi: Nível da água baixando; Conta de água aumentando");
    expect(msg).toContain("• Há quanto tempo: Há algumas semanas");
    expect(msg).toContain("• Cidade da piscina: Londrina PR");
  });

  it("pré-diagnóstico sem respostas marca como não informado", () => {
    const msg = diagnosticMessage({ poolType: null, signs: [], duration: null, city: "" });
    expect(msg.match(/Não informado/g)).toHaveLength(4);
  });

  it("mensagens por origem seguem o briefing", () => {
    expect(whatsappMessages.hero).toBe(
      "Olá! Minha piscina está perdendo água e gostaria de saber como funciona o serviço de caça-vazamentos.",
    );
    expect(whatsappMessages.floating).toBe("Olá! Encontrei a Matsue pelo site e gostaria de solicitar informações.");
    expect(poolPointMessage("Ralo de fundo")).toContain("ralo de fundo");
  });
});

describe("número oficial da empresa", () => {
  it("gera link do WhatsApp com o número comercial (43) 99870-0677", async () => {
    const { company } = await import("@/config/company");
    const { formatPhoneBR } = await import("@/lib/format");
    expect(normalizeWhatsAppNumber(company.whatsapp)).toBe("5543998700677");
    expect(buildWhatsAppUrl(whatsappMessages.hero)).toBe(
      `https://wa.me/5543998700677?text=${encodeURIComponent(whatsappMessages.hero)}`,
    );
    expect(formatPhoneBR(company.phone)).toBe("(43) 99870-0677");
  });
});
