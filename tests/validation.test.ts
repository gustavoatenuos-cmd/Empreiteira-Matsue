import { describe, expect, it } from "vitest";
import { parseDecimal, sanitizeDecimalInput, validateField } from "@/lib/validation";

describe("parseDecimal", () => {
  it.each([
    ["8", 8],
    ["8,5", 8.5],
    ["8.5", 8.5],
    [" 4 ", 4],
    [",5", 0.5],
    ["0,25", 0.25],
    ["1.234,5", 1234.5],
    ["1,234.5", 1234.5],
    ["8.", 8],
    ["+3", 3],
  ])("aceita %s", (raw, expected) => {
    const parsed = parseDecimal(raw);
    expect(parsed.ok).toBe(true);
    if (parsed.ok) expect(parsed.value).toBeCloseTo(expected, 10);
  });

  it.each([
    ["", "empty"],
    ["   ", "empty"],
    ["-2", "negative"],
    ["−2", "negative"],
    ["0", "zero"],
    ["0,0", "zero"],
    ["abc", "invalid"],
    ["1e3", "invalid"],
    ["Infinity", "invalid"],
    ["NaN", "invalid"],
    ["1,2,3", "invalid"],
    ["1.2.3", "invalid"],
    [".", "invalid"],
  ])("rejeita %s", (raw, error) => {
    const parsed = parseDecimal(raw);
    expect(parsed.ok).toBe(false);
    if (!parsed.ok) expect(parsed.error).toBe(error);
  });

  it("respeita o limite máximo", () => {
    const parsed = validateField("150", { max: 100 });
    expect(parsed.ok).toBe(false);
    if (!parsed.ok) expect(parsed.error).toBe("too_large");
  });

  it("sanitiza a digitação", () => {
    expect(sanitizeDecimalInput("8 m")).toBe("8");
    expect(sanitizeDecimalInput("-2,5cm")).toBe("2,5");
  });
});
