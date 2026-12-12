const cache = new Map<number, Intl.NumberFormat>();

function formatter(fractionDigits: number): Intl.NumberFormat {
  let f = cache.get(fractionDigits);
  if (!f) {
    f = new Intl.NumberFormat("pt-BR", {
      minimumFractionDigits: 0,
      maximumFractionDigits: fractionDigits,
    });
    cache.set(fractionDigits, f);
  }
  return f;
}

/** Formata números no padrão brasileiro (1.234,5). Nunca retorna NaN ou Infinity. */
export function formatNumber(value: number, fractionDigits = 1): string {
  if (!Number.isFinite(value)) return "0";
  return formatter(fractionDigits).format(value);
}

/** Litros: inteiros a partir de 100 L; uma casa decimal abaixo disso. */
export function formatLiters(value: number): string {
  if (!Number.isFinite(value)) return "0";
  return formatNumber(value, Math.abs(value) >= 100 ? 0 : 1);
}

export function formatDateBR(isoDate: string): string {
  const [y, m, d] = isoDate.split("-").map(Number);
  if (!y || !m || !d) return isoDate;
  return new Intl.DateTimeFormat("pt-BR", { day: "2-digit", month: "long", year: "numeric", timeZone: "UTC" }).format(
    new Date(Date.UTC(y, m - 1, d)),
  );
}

export function formatCnpj(raw: string): string {
  const d = raw.replace(/\D/g, "");
  if (d.length !== 14) return raw;
  return `${d.slice(0, 2)}.${d.slice(2, 5)}.${d.slice(5, 8)}/${d.slice(8, 12)}-${d.slice(12)}`;
}

export function formatPhoneBR(raw: string): string {
  let d = raw.replace(/\D/g, "");
  if (d.startsWith("55") && (d.length === 12 || d.length === 13)) d = d.slice(2);
  if (d.length === 11) return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
  if (d.length === 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return raw;
}
