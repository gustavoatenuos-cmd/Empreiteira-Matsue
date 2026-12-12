import { beforeEach, describe, expect, it } from "vitest";
import { __resetAnalyticsState, buildEventPayload, isDuplicate } from "@/lib/analytics";
import { campaignParams, parseAttribution } from "@/lib/attribution";

describe("atribuição de campanha", () => {
  it("captura UTMs, gclid e fbclid", () => {
    const a = parseAttribution("?utm_source=google&utm_medium=cpc&utm_campaign=piscina&gclid=abc123&fbclid=xyz&foo=bar");
    expect(a).toEqual({ utm_source: "google", utm_medium: "cpc", utm_campaign: "piscina", gclid: "abc123", fbclid: "xyz" });
  });

  it("envia só UTMs para analytics (sem identificadores de clique)", () => {
    const params = campaignParams({ utm_source: "meta", gclid: "abc", fbclid: "xyz" });
    expect(params).toEqual({ utm_source: "meta" });
  });
});

describe("camada de eventos", () => {
  beforeEach(() => __resetAnalyticsState());

  it("monta o payload com seção, botão e horário", () => {
    const payload = buildEventPayload("whatsapp_click", { section: "hero", button: "Falar com um especialista" });
    expect(payload.event).toBe("whatsapp_click");
    expect(payload.event_section).toBe("hero");
    expect(payload.event_button).toBe("Falar com um especialista");
    expect(typeof payload.event_time).toBe("string");
    expect(payload).not.toHaveProperty("section");
  });

  it("bloqueia eventos duplicados em sequência", () => {
    expect(isDuplicate("x", 1000)).toBe(false);
    expect(isDuplicate("x", 1500)).toBe(true);
    expect(isDuplicate("x", 3000)).toBe(false);
  });
});
