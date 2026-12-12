"""
Gera a textura de cáusticas (luz refletida no fundo da piscina) usada no site.

Saída: public/images/textures/caustics.webp — tile sem emendas, linhas brancas com
alfa, para ser combinada por CSS sobre os fundos azuis.

Uso: python3 scripts/generate-water-texture.py
"""

from pathlib import Path

import numpy as np
from PIL import Image

SIZE = 512
CELLS = 26
SEED = 7

rng = np.random.default_rng(SEED)
ys, xs = np.mgrid[0:SIZE, 0:SIZE].astype(np.float32) / SIZE

# Distorção suave e periódica (frequências inteiras mantêm o tile contínuo).
warp_x = 0.018 * np.sin(2 * np.pi * (2 * ys + 1 * xs)) + 0.010 * np.sin(2 * np.pi * (3 * xs - 2 * ys) + 1.3)
warp_y = 0.018 * np.sin(2 * np.pi * (2 * xs - 1 * ys) + 0.7) + 0.010 * np.sin(2 * np.pi * (3 * ys + 1 * xs) + 2.1)
u = (xs + warp_x) % 1.0
v = (ys + warp_y) % 1.0


def worley_edges(points: np.ndarray) -> np.ndarray:
    f1 = np.full(u.shape, 10.0, dtype=np.float32)
    f2 = np.full(u.shape, 10.0, dtype=np.float32)
    for px, py in points:
        dx = np.abs(u - px)
        dy = np.abs(v - py)
        dx = np.minimum(dx, 1.0 - dx)
        dy = np.minimum(dy, 1.0 - dy)
        d = np.sqrt(dx * dx + dy * dy)
        closer = d < f1
        f2 = np.where(closer, f1, np.minimum(f2, d))
        f1 = np.where(closer, d, f1)
    return f2 - f1


points_a = rng.random((CELLS, 2)).astype(np.float32)
points_b = rng.random((CELLS + 9, 2)).astype(np.float32)

edge_a = worley_edges(points_a)
edge_b = worley_edges(points_b)

line_a = np.exp(-edge_a * 95.0)
line_b = np.exp(-edge_b * 140.0) * 0.55
light = np.clip(line_a + line_b, 0.0, 1.0) ** 1.35

alpha = (light * 255).astype(np.uint8)
rgba = np.zeros((SIZE, SIZE, 4), dtype=np.uint8)
rgba[..., 0] = 255
rgba[..., 1] = 255
rgba[..., 2] = 255
rgba[..., 3] = alpha

out = Path(__file__).resolve().parent.parent / "public" / "images" / "textures" / "caustics.webp"
out.parent.mkdir(parents=True, exist_ok=True)
Image.fromarray(rgba, "RGBA").save(out, "WEBP", quality=72, method=6)
print(f"ok: {out} ({out.stat().st_size // 1024} KB)")
