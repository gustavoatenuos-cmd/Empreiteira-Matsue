/**
 * Geometria da piscina em perspectiva isométrica (corte técnico).
 * Unidades do mundo em metros: x = comprimento, y = largura, z = altura (0 = nível do deck).
 * O bloco de terreno é cortado no eixo central da piscina (y = 2), revelando a água,
 * a estrutura e as tubulações enterradas.
 */

export type Vec3 = readonly [number, number, number];
export type Pt = readonly [number, number];

const K = 40; // px por metro
const C = Math.cos(Math.PI / 6);
const S = 0.5;

export function iso([x, y, z]: Vec3): Pt {
  return [(x - y) * C * K, ((x + y) * S - z) * K];
}

export function poly(points: Vec3[]): string {
  return points
    .map((p, i) => {
      const [sx, sy] = iso(p);
      return `${i === 0 ? "M" : "L"}${sx.toFixed(1)} ${sy.toFixed(1)}`;
    })
    .join(" ")
    .concat(" Z");
}

export function line(points: Vec3[]): string {
  return points
    .map((p, i) => {
      const [sx, sy] = iso(p);
      return `${i === 0 ? "M" : "L"}${sx.toFixed(1)} ${sy.toFixed(1)}`;
    })
    .join(" ");
}

/** Círculo em um plano do mundo, projetado (aproximado por polígono). */
export function planeCircle(center: Vec3, r: number, plane: "z" | "y" | "x", segments = 28): string {
  const pts: Vec3[] = [];
  for (let i = 0; i < segments; i++) {
    const a = (i / segments) * Math.PI * 2;
    const u = Math.cos(a) * r;
    const v = Math.sin(a) * r;
    const [cx, cy, cz] = center;
    if (plane === "z") pts.push([cx + u, cy + v, cz]);
    else if (plane === "y") pts.push([cx + u, cy, cz + v]);
    else pts.push([cx, cy + u, cz + v]);
  }
  return poly(pts);
}

// ---- Dimensões ----
export const POOL_L = 8;
export const CUT_Y = 2; // corte no eixo central (piscina com 4 m de largura)
export const WALL = 0.2;
export const SLAB = 0.22;
export const COPING = 0.3;
export const WATER_Z = -0.14;
export const BLOCK = { x0: -1.4, x1: 12.4, y0: -1.5, zb: -2.7 } as const;

/** Perfil do fundo: parte rasa, rampa e parte funda. */
export const FLOOR_BREAKS: readonly [number, number][] = [
  [0, -1.05],
  [3.2, -1.05],
  [5.8, -1.75],
  [8, -1.75],
];

export function floorZ(x: number): number {
  for (let i = 0; i < FLOOR_BREAKS.length - 1; i++) {
    const [xa, za] = FLOOR_BREAKS[i]!;
    const [xb, zb] = FLOOR_BREAKS[i + 1]!;
    if (x >= xa && x <= xb) return za + ((x - xa) / (xb - xa)) * (zb - za);
  }
  return FLOOR_BREAKS[FLOOR_BREAKS.length - 1]![1];
}

/** x mínimo do fundo para uma cota z (fundo desce com x). */
export function floorXForZ(z: number): number {
  if (z >= -1.05) return 0;
  if (z <= -1.75) return 5.8;
  return 3.2 + ((z - -1.05) / (-1.75 - -1.05)) * (5.8 - 3.2);
}

// ---- Pontos de interesse (mundo) ----
export const FEATURES = {
  returns: [
    [2.2, 0, -0.45],
    [5.4, 0, -0.45],
  ] as Vec3[],
  sectionReturn: [8, CUT_Y, -0.55] as Vec3,
  light: [4.0, 0, -0.66] as Vec3,
  skimmer: { x0: 6.55, x1: 7.25, zTop: -0.02, zBottom: -0.3, lid: [6.9, -0.62, 0] as Vec3 },
  drain: [6.9, 1.2, -1.75] as Vec3,
  crack: [
    [0.85, 0, -0.18],
    [0.98, 0, -0.36],
    [0.9, 0, -0.5],
    [1.06, 0, -0.7],
    [0.99, 0, -0.86],
  ] as Vec3[],
  pump: { x0: 9.9, x1: 10.8, y0: 1.15, y1: 1.95, h: 0.5 },
  filter: { c: [11.35, 0.45, 0] as Vec3, r: 0.42, h: 1.05 },
};

export const PIPES = {
  suction: [
    [6.9, CUT_Y, -1.75 - SLAB],
    [6.9, CUT_Y, -2.18],
    [10.35, CUT_Y, -2.18],
    [10.35, CUT_Y, 0],
  ] as Vec3[],
  returnLine: [
    [11.05, CUT_Y, 0],
    [11.05, CUT_Y, -0.55],
    [8 + WALL, CUT_Y, -0.55],
  ] as Vec3[],
  aboveDeck: [
    [10.8, 1.55, 0.28],
    [11.35, 1.55, 0.28],
    [11.35, 0.87, 0.28],
  ] as Vec3[],
  returnAbove: [
    [11.05, 0.85, 0.16],
    [11.05, CUT_Y, 0.16],
    [11.05, CUT_Y, 0],
  ] as Vec3[],
};

export const HOTSPOTS: Record<string, Vec3> = {
  tubulacoes: [9.1, CUT_Y, -2.18],
  retorno: FEATURES.returns[0]!,
  ralo: FEATURES.drain,
  iluminacao: FEATURES.light,
  estrutura: [1.2, CUT_Y, -1.16],
  skimmer: [6.9, 0, -0.16],
};

// ---- Caixa de visualização ----
const corners: Vec3[] = [
  [BLOCK.x0, BLOCK.y0, 0],
  [BLOCK.x1, BLOCK.y0, 0],
  [BLOCK.x1, CUT_Y, 0],
  [BLOCK.x0, CUT_Y, 0],
  [BLOCK.x1, BLOCK.y0, BLOCK.zb],
  [BLOCK.x1, CUT_Y, BLOCK.zb],
  [BLOCK.x0, CUT_Y, BLOCK.zb],
  [11.35, 0.03, 1.05],
];
const xs = corners.map((c) => iso(c)[0]);
const ys = corners.map((c) => iso(c)[1]);
const PAD = 24;
const LABEL_SPACE = 64;
export const VIEWBOX = {
  x: Math.floor(Math.min(...xs) - PAD),
  y: Math.floor(Math.min(...ys) - PAD - LABEL_SPACE),
  w: Math.ceil(Math.max(...xs) - Math.min(...xs) + PAD * 2),
  h: Math.ceil(Math.max(...ys) - Math.min(...ys) + PAD * 2 + LABEL_SPACE),
};

export function toPercent(p: Vec3): { left: number; top: number } {
  const [sx, sy] = iso(p);
  return { left: ((sx - VIEWBOX.x) / VIEWBOX.w) * 100, top: ((sy - VIEWBOX.y) / VIEWBOX.h) * 100 };
}
