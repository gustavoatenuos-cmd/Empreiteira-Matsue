import {
  BLOCK,
  COPING,
  CUT_Y,
  FEATURES,
  FLOOR_BREAKS,

  POOL_L,
  SLAB,
  WALL,
  WATER_Z,
  floorXForZ,
  floorZ,
  iso,
  line,
  planeCircle,
  poly,
  type Vec3,
} from "./poolGeometry";

/** Caminhos SVG da piscina em corte, calculados uma única vez (sem estado). */

export const floorProfile = (y: number, offset = 0): Vec3[] => FLOOR_BREAKS.map(([x, z]) => [x, y, z - offset] as Vec3);


export const rightFace = poly([
  [BLOCK.x1, BLOCK.y0, 0],
  [BLOCK.x1, CUT_Y, 0],
  [BLOCK.x1, CUT_Y, BLOCK.zb],
  [BLOCK.x1, BLOCK.y0, BLOCK.zb],
]);

export const deck = `${poly([
  [BLOCK.x0, BLOCK.y0, 0],
  [BLOCK.x1, BLOCK.y0, 0],
  [BLOCK.x1, CUT_Y, 0],
  [BLOCK.x0, CUT_Y, 0],
])} ${poly([
  [-WALL - COPING, -WALL - COPING, 0],
  [POOL_L + WALL + COPING, -WALL - COPING, 0],
  [POOL_L + WALL + COPING, CUT_Y, 0],
  [-WALL - COPING, CUT_Y, 0],
])}`;

export const coping = `${poly([
  [-WALL - COPING, -WALL - COPING, 0],
  [POOL_L + WALL + COPING, -WALL - COPING, 0],
  [POOL_L + WALL + COPING, CUT_Y, 0],
  [-WALL - COPING, CUT_Y, 0],
])} ${poly([
  [0, 0, 0],
  [POOL_L, 0, 0],
  [POOL_L, CUT_Y, 0],
  [0, CUT_Y, 0],
])}`;

export const farWall = poly([[0, 0, 0], [POOL_L, 0, 0], ...[...floorProfile(0)].reverse()]);
export const leftWall = poly([
  [0, 0, 0],
  [0, CUT_Y, 0],
  [0, CUT_Y, floorZ(0)],
  [0, 0, floorZ(0)],
]);

export const floorPieces = FLOOR_BREAKS.slice(0, -1).map(([xa, za], i) => {
  const [xb, zb] = FLOOR_BREAKS[i + 1]!;
  return poly([
    [xa, 0, za],
    [xb, 0, zb],
    [xb, CUT_Y, zb],
    [xa, CUT_Y, za],
  ]);
});

export const TILE = 0.5;
export const tileLines: string[] = [];
// Fundo: linhas transversais e longitudinais
for (let x = TILE; x < POOL_L; x += TILE) tileLines.push(line([[x, 0, floorZ(x)], [x, CUT_Y, floorZ(x)]]));
for (let y = TILE; y < CUT_Y; y += TILE) tileLines.push(line(floorProfile(y)));
// Parede do fundo
for (let x = TILE; x < POOL_L; x += TILE) tileLines.push(line([[x, 0, 0], [x, 0, floorZ(x)]]));
for (let z = -0.3; z > -1.75; z -= 0.3) tileLines.push(line([[floorXForZ(z), 0, z], [POOL_L, 0, z]]));
// Parede lateral
for (let y = TILE; y < CUT_Y; y += TILE) tileLines.push(line([[0, y, 0], [0, y, floorZ(0)]]));
for (let z = -0.3; z > floorZ(0); z -= 0.3) tileLines.push(line([[0, 0, z], [0, CUT_Y, z]]));

export const waterSurface = poly([
  [0, 0, WATER_Z],
  [POOL_L, 0, WATER_Z],
  [POOL_L, CUT_Y, WATER_Z],
  [0, CUT_Y, WATER_Z],
]);
export const waterlineFar = line([[0, 0, WATER_Z], [POOL_L, 0, WATER_Z]]);
export const waterlineLeft = line([[0, 0, WATER_Z], [0, CUT_Y, WATER_Z]]);

// Corte (plano y = CUT_Y)
export const shellOuter: Vec3[] = [[-WALL, CUT_Y, 0], ...floorProfile(CUT_Y, SLAB).map(([x, y, z], i, arr) => {
  if (i === 0) return [x - WALL, y, z] as Vec3;
  if (i === arr.length - 1) return [x + WALL, y, z] as Vec3;
  return [x, y, z] as Vec3;
}), [POOL_L + WALL, CUT_Y, 0]];
export const shellInner: Vec3[] = [[0, CUT_Y, 0], ...floorProfile(CUT_Y), [POOL_L, CUT_Y, 0]];
export const cutBlock = poly([
  [BLOCK.x0, CUT_Y, 0],
  [BLOCK.x1, CUT_Y, 0],
  [BLOCK.x1, CUT_Y, BLOCK.zb],
  [BLOCK.x0, CUT_Y, BLOCK.zb],
]);
export const soilSection = `${cutBlock} ${poly(shellOuter)}`;
export const shellSection = `${poly(shellOuter)} ${poly(shellInner)}`;
export const waterSection = poly([[0, CUT_Y, WATER_Z], ...floorProfile(CUT_Y), [POOL_L, CUT_Y, WATER_Z]]);
export const waterSectionTop = line([[0, CUT_Y, WATER_Z], [POOL_L, CUT_Y, WATER_Z]]);
export const cutTopEdge = line([[BLOCK.x0, CUT_Y, 0], [BLOCK.x1, CUT_Y, 0]]);
export const strata = [-0.9, -1.9].map((z) => line([[BLOCK.x0, CUT_Y, z], [-WALL - 0.05, CUT_Y, z]]));
export const strataRight = [-0.9, -1.4, -2.45].map((z) => line([[POOL_L + WALL + 0.05, CUT_Y, z], [BLOCK.x1, CUT_Y, z]]));

// Fixações na parede do fundo (plano y = 0)
export const returnShapes = FEATURES.returns.map((p) => ({ outer: planeCircle(p, 0.13, "y"), inner: planeCircle(p, 0.06, "y") }));
export const lightLens = planeCircle(FEATURES.light, 0.2, "y");
export const lightRing = planeCircle(FEATURES.light, 0.27, "y");
export const sk = FEATURES.skimmer;
export const skimmerMouth = poly([
  [sk.x0, 0, sk.zTop],
  [sk.x1, 0, sk.zTop],
  [sk.x1, 0, sk.zBottom],
  [sk.x0, 0, sk.zBottom],
]);
export const skimmerLid = planeCircle(sk.lid, 0.24, "z");
export const skimmerBox = poly([
  [sk.x0 - 0.05, -0.95, 0],
  [sk.x1 + 0.05, -0.95, 0],
  [sk.x1 + 0.05, -WALL - 0.02, 0],
  [sk.x0 - 0.05, -WALL - 0.02, 0],
]);
export const crack = line(FEATURES.crack);

export const d = FEATURES.drain;
export const drainPlate = poly([
  [d[0] - 0.28, d[1] - 0.28, d[2]],
  [d[0] + 0.28, d[1] - 0.28, d[2]],
  [d[0] + 0.28, d[1] + 0.28, d[2]],
  [d[0] - 0.28, d[1] + 0.28, d[2]],
]);
export const drainSlats = [-0.16, -0.05, 0.06, 0.17].map((o) =>
  line([
    [d[0] - 0.2, d[1] + o, d[2]],
    [d[0] + 0.2, d[1] + o, d[2]],
  ]),
);

// Nicho de retorno no corte
export const sr = FEATURES.sectionReturn;
export const sectionNozzle = line([
  [sr[0] + 0.02, sr[1], sr[2]],
  [sr[0] - 0.16, sr[1], sr[2]],
]);

// Equipamentos no deck
export const pm = FEATURES.pump;
export const pumpTop = poly([
  [pm.x0, pm.y0, pm.h],
  [pm.x1, pm.y0, pm.h],
  [pm.x1, pm.y1, pm.h],
  [pm.x0, pm.y1, pm.h],
]);
export const pumpFront = poly([
  [pm.x0, pm.y1, pm.h],
  [pm.x1, pm.y1, pm.h],
  [pm.x1, pm.y1, 0],
  [pm.x0, pm.y1, 0],
]);
export const pumpRight = poly([
  [pm.x1, pm.y0, pm.h],
  [pm.x1, pm.y1, pm.h],
  [pm.x1, pm.y1, 0],
  [pm.x1, pm.y0, 0],
]);
export const ft = FEATURES.filter;
export const [fcx, fcy] = iso(ft.c);
export const ftRx = ft.r * Math.SQRT2 * Math.cos(Math.PI / 6) * 40;
export const ftRy = ft.r * Math.SQRT2 * 0.5 * 40;
export const ftH = ft.h * 40;
export const filterBody = `M${(fcx - ftRx).toFixed(1)} ${(fcy - ftH).toFixed(1)} V${fcy.toFixed(1)} A${ftRx.toFixed(1)} ${ftRy.toFixed(1)} 0 0 0 ${(fcx + ftRx).toFixed(1)} ${fcy.toFixed(1)} V${(fcy - ftH).toFixed(1)} Z`;

export const blockShadow = (() => {
  const [ax, ay] = iso([BLOCK.x0, CUT_Y, BLOCK.zb]);
  const [bx, by] = iso([BLOCK.x1, CUT_Y, BLOCK.zb]);
  const [cx, cy] = iso([BLOCK.x1, BLOCK.y0, BLOCK.zb]);
  return `M${ax} ${ay + 6} L${bx} ${by + 6} L${cx + 10} ${cy + 6} L${cx + 26} ${cy + 22} L${bx + 18} ${by + 26} L${ax + 18} ${ay + 26} Z`;
})();

