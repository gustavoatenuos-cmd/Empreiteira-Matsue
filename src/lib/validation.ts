export type ParseError = "empty" | "invalid" | "negative" | "zero" | "too_large";

export type ParseResult = { ok: true; value: number } | { ok: false; error: ParseError };

/**
 * Converte texto digitado em número, aceitando vírgula ou ponto como separador decimal.
 * Exemplos válidos: "8", "8,5", "8.5", ",5", "1.234,5", "1,234.5".
 */
export function parseDecimal(raw: string): ParseResult {
  const input = raw.replace(/\s+/g, "");
  if (input === "") return { ok: false, error: "empty" };
  if (input.startsWith("-") || input.startsWith("−")) {
    return /\d/.test(input) ? { ok: false, error: "negative" } : { ok: false, error: "invalid" };
  }

  const body = input.startsWith("+") ? input.slice(1) : input;
  if (!/^[\d.,]+$/.test(body) || !/\d/.test(body)) return { ok: false, error: "invalid" };

  const lastComma = body.lastIndexOf(",");
  const lastDot = body.lastIndexOf(".");
  let normalized: string;

  if (lastComma !== -1 && lastDot !== -1) {
    // Os dois separadores: o último é o decimal, o outro é separador de milhar.
    normalized =
      lastComma > lastDot
        ? body.replace(/\./g, "").replace(",", ".")
        : body.replace(/,/g, "");
  } else if (lastComma !== -1) {
    if (body.indexOf(",") !== lastComma) return { ok: false, error: "invalid" };
    normalized = body.replace(",", ".");
  } else {
    if (lastDot !== -1 && body.indexOf(".") !== lastDot) return { ok: false, error: "invalid" };
    normalized = body;
  }

  if (normalized.startsWith(".")) normalized = `0${normalized}`;
  if (!/^\d+(\.\d+)?$/.test(normalized) && !/^\d+\.$/.test(normalized)) {
    return { ok: false, error: "invalid" };
  }

  const value = Number(normalized);
  if (!Number.isFinite(value)) return { ok: false, error: "invalid" };
  if (value === 0) return { ok: false, error: "zero" };
  return { ok: true, value };
}

export type FieldRule = { max: number };

export function validateField(raw: string, rule: FieldRule): ParseResult {
  const parsed = parseDecimal(raw);
  if (!parsed.ok) return parsed;
  if (parsed.value > rule.max) return { ok: false, error: "too_large" };
  return parsed;
}

export function errorMessage(error: ParseError, max: number, unit: string): string {
  switch (error) {
    case "empty":
      return "Preencha este campo.";
    case "invalid":
      return "Use apenas números, com vírgula ou ponto para decimais.";
    case "negative":
      return "O valor não pode ser negativo.";
    case "zero":
      return "Informe um valor maior que zero.";
    case "too_large":
      return `Informe um valor de até ${max.toLocaleString("pt-BR")} ${unit}.`;
  }
}

/** Remove caracteres não permitidos enquanto o visitante digita. */
export function sanitizeDecimalInput(raw: string): string {
  return raw.replace(/[^\d.,]/g, "").slice(0, 12);
}
