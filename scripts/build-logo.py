"""
Reconstrução vetorial do logotipo da Empreiteira Matsue (a partir da arte enviada pelo cliente).

Gera, em public/brand/:
  logo-matsue.svg               logo completo (símbolo + textos) para fundo claro
  logo-matsue-white.svg         logo completo para fundo escuro
  logo-matsue-horizontal.svg    versão horizontal (cabeçalho do site)
  logo-matsue-horizontal-white.svg
  simbolo-matsue.svg            somente o símbolo
  favicon.svg / apple-touch-icon.svg   ícones da aba do navegador e do celular
As versões PNG/ICO são geradas a partir destes SVGs (veja o README).

Os textos são convertidos em curvas com a fonte Montserrat (SIL Open Font License), então o
logo não depende de nenhuma fonte instalada.

Uso:
  pip install fonttools brotli
  (cd /tmp && npm pack @fontsource-variable/montserrat@5 && tar xzf fontsource-variable-montserrat-*.tgz)
  python3 scripts/build-logo.py
"""

import os
from pathlib import Path

from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer

ROOT = Path(__file__).resolve().parent.parent
FONT_FILE = Path(os.environ.get("MONTSERRAT_VARIABLE", "/tmp/package/files/montserrat-latin-wght-normal.woff2"))
BRAND = ROOT / "public" / "brand"


_fonts: dict[int, TTFont] = {}


def font(weight: int) -> TTFont:
    """Instância estática da Montserrat variável no peso pedido."""
    if weight not in _fonts:
        _fonts[weight] = instancer.instantiateVariableFont(TTFont(FONT_FILE), {"wght": weight})
    return _fonts[weight]


def fitted_text_path(text: str, weight: int, cap_px: float, boxes: list[tuple[float, float]], baseline: float) -> str:
    """Texto em curvas com cada letra ajustada à caixa (x inicial, x final) medida na arte original."""
    f = font(weight)
    gs = f.getGlyphSet()
    cmap = f.getBestCmap()
    scale = cap_px / f["OS/2"].sCapHeight
    svg = SVGPathPen(gs, ntos=lambda v: f"{v:.2f}".rstrip("0").rstrip("."))
    for ch, (x0, x1) in zip(text, boxes):
        name = cmap[ord(ch)]
        bp = BoundsPen(gs)
        gs[name].draw(bp)
        gx0, _, gx1, _ = bp.bounds
        sx = (x1 - x0) / ((gx1 - gx0) * scale) * scale
        gs[name].draw(TransformPen(svg, (sx, 0, 0, -scale, x0 - gx0 * sx, baseline)))
    return svg.getCommands()


def text_path(text: str, weight: int, cap_px: float, x_left: float, x_right: float, baseline: float) -> str:
    """Texto em curvas, com espaçamento ajustado para ocupar exatamente x_left..x_right (tinta)."""
    f = font(weight)
    gs = f.getGlyphSet()
    cmap = f.getBestCmap()
    hmtx = f["hmtx"]
    scale = cap_px / f["OS/2"].sCapHeight
    names = [cmap[ord(c)] for c in text]

    def bounds(name):
        bp = BoundsPen(gs)
        gs[name].draw(bp)
        return bp.bounds

    first, last = bounds(names[0]), bounds(names[-1])
    advances = [hmtx[n][0] * scale for n in names]
    natural = sum(advances[:-1]) + last[2] * scale - first[0] * scale
    spacing = (x_right - x_left - natural) / (len(names) - 1)

    svg = SVGPathPen(gs, ntos=lambda v: f"{v:.2f}".rstrip("0").rstrip("."))
    pen_x = x_left - first[0] * scale
    for i, name in enumerate(names):
        gs[name].draw(TransformPen(svg, (scale, 0, 0, -scale, pen_x, baseline)))
        pen_x += advances[i] + spacing
    return svg.getCommands()


# ---------------------------------------------------------------------------
# Símbolo (coordenadas da arte original, 640 px). Faces desenhadas de trás para a frente.
# ---------------------------------------------------------------------------

FACES = [
    # id, pontos, gradiente (x1, y1, x2, y2, [cores]) — tons da arte original
    ("haste-esq", [(133, 216), (172, 216), (172, 384), (133, 384)], (133, 0, 172, 0, ["#4d4d4d", "#3a3a3a"])),
    ("diag-esq", [(133, 216), (182, 216), (262, 341), (236, 380)], (0, 216, 0, 380, ["#7d7d7d", "#575757"])),
    ("prancha-esq", [(261, 224), (309, 182), (309, 268), (261.5, 341)], (0, 182, 0, 341, ["#7b7b7b", "#5e5e5e", "#343434"])),
    ("dobra-esq", [(240, 307), (261, 276), (261.5, 341)], (0, 276, 0, 341, ["#4e4e4e", "#3e3e3e"])),
    ("prancha-dir", [(317, 180), (370, 224), (370, 312), (317, 312)], (0, 180, 0, 300, ["#6f6f6f", "#4a4a4a", "#303030"])),
    ("telhado-esq", [(333, 244), (241, 384), (276, 384), (324, 315), (352, 290)], (330, 270, 250, 384, ["#2a2a2a", "#454545", "#5c5c5c"])),
    ("haste-dir", [(465, 216), (504, 216), (504, 384), (465, 384)], (465, 0, 504, 0, ["#333333", "#555555"])),
    ("diag-dir", [(456, 216), (504, 216), (389, 384), (370, 384), (354, 361)], (0, 216, 0, 384, ["#7b7b7b", "#5f5f5f", "#555555"])),
    ("aresta", [(309, 281), (381, 384), (369, 384), (321, 313)], (0, 281, 0, 384, ["#2f2f2f", "#242424"])),
    ("telhado-luz", [(333, 244), (408, 352), (389, 384), (381, 384), (309, 281)], (0, 244, 0, 384, ["#7a7a7a", "#6a6a6a", "#5a5a5a"])),
]
WINDOWS = [(311, 353), (326, 353), (311, 367.5), (326, 367.5)]
WINDOW_SIZE = (9.5, 10.5)

# Tons para fundo escuro: mesmas relações de luz, em cinzas claros.
DARK_BG_MAP = {
    "#4d4d4d": "#b9c2cc", "#3a3a3a": "#9aa5b1", "#7d7d7d": "#eef2f6", "#575757": "#c9d1d9",
    "#7b7b7b": "#eef2f6", "#5e5e5e": "#cfd6de", "#343434": "#98a3af", "#3c3c3c": "#9aa5b1",
    "#2c2c2c": "#8592a0", "#4e4e4e": "#b0bac5", "#3e3e3e": "#9ca7b3", "#6f6f6f": "#dfe5eb", "#4a4a4a": "#bcc5ce", "#303030": "#94a0ad",
    "#2a2a2a": "#8592a0", "#454545": "#aab4bf", "#5c5c5c": "#c2cbd4", "#333333": "#9aa5b1",
    "#555555": "#c5cdd6", "#5f5f5f": "#d2d9e0", "#2f2f2f": "#7f8c9a", "#242424": "#738190",
    "#7a7a7a": "#ffffff", "#6a6a6a": "#e6ebf0", "#5a5a5a": "#cdd5dd", "#5b5b5b": "#c2cbd4",
}

COLORS = {
    "light": {"empreiteira": "#4b4b4b", "matsue": "#0e2541", "slogan": "#2b2b2b", "window": "#5b5b5b"},
    "dark": {"empreiteira": "#c9d3de", "matsue": "#ffffff", "slogan": "#dfe6ee", "window": "#c2cbd4"},
}


def pts(points):
    return " ".join(f"{x:g},{y:g}" for x, y in points)


def mark_svg(prefix: str, tone: str) -> str:
    defs, shapes = [], []
    for face_id, points, (x1, y1, x2, y2, stops) in FACES:
        gid = f"{prefix}-{face_id}"
        cols = stops if tone == "light" else [DARK_BG_MAP.get(c, c) for c in stops]
        n = len(cols)
        stop_xml = "".join(f'<stop offset="{i / (n - 1):g}" stop-color="{c}"/>' for i, c in enumerate(cols))
        defs.append(
            f'<linearGradient id="{gid}" gradientUnits="userSpaceOnUse" x1="{x1}" y1="{y1}" x2="{x2}" y2="{y2}">{stop_xml}</linearGradient>'
        )
        shapes.append(f'<polygon points="{pts(points)}" fill="url(#{gid})"/>')
    w, h = WINDOW_SIZE
    win = COLORS[tone]["window"]
    for x, y in WINDOWS:
        shapes.append(f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="0.8" fill="{win}"/>')
    return f"<defs>{''.join(defs)}</defs>{''.join(shapes)}"


TEXTS = {
    "empreiteira": text_path("EMPREITEIRA", 500, 9.6, 245, 395, 401.4),
    # A fonte do "MATSUE" original é ~15% mais larga que a Montserrat: cada letra é ajustada à arte.
    "matsue": fitted_text_path(
        "MATSUE", 650, 45.6, [(131, 191), (210, 267), (272, 317), (333, 377), (399, 447), (471, 510.5)], 453.6
    ),
    "slogan": text_path("ESPECIALISTA EM PISCINAS", 500, 13.4, 131, 509, 479.3),
}



def stacked(tone: str, prefix: str) -> str:
    c = COLORS[tone]
    body = mark_svg(prefix, tone) + "".join(
        f'<path d="{TEXTS[k]}" fill="{c[k]}"/>' for k in ("empreiteira", "matsue", "slogan")
    )
    return (
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="121 169 399 321" role="img" aria-label="Empreiteira Matsue — Especialista em piscinas">'
        f"<title>Empreiteira Matsue</title>{body}</svg>\n"
    )


HORIZONTAL_VIEWBOX = "125 172 1040 218"


def horizontal_inner(tone: str, prefix: str) -> str:
    """Símbolo à esquerda e o bloco de textos à direita, centralizado na altura do símbolo."""
    c = COLORS[tone]
    s = 1.6  # bloco de texto original: x 131–510, y 392–480
    tx = 504 + 44 - 131 * s
    ty = (179 + 384) / 2 - (392 + 480) / 2 * s
    text = "".join(f'<path d="{TEXTS[k]}" fill="{c[k]}"/>' for k in ("empreiteira", "matsue", "slogan"))
    return mark_svg(prefix, tone) + f'<g transform="translate({tx:.2f} {ty:.2f}) scale({s})">{text}</g>'


def horizontal(tone: str, prefix: str) -> str:
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{HORIZONTAL_VIEWBOX}" role="img" aria-label="Empreiteira Matsue — Especialista em piscinas">'
        f"<title>Empreiteira Matsue</title>{horizontal_inner(tone, prefix)}</svg>\n"
    )


def symbol(tone: str, prefix: str) -> str:
    return (
        '<svg xmlns="http://www.w3.org/2000/svg" viewBox="123 170 391 224" role="img" aria-label="Empreiteira Matsue">'
        f"<title>Empreiteira Matsue</title>{mark_svg(prefix, tone)}</svg>\n"
    )


def favicon(rounded: bool = True) -> str:
    """Símbolo sobre fundo branco (legível em abas claras e escuras e nos resultados do Google)."""
    size = 512
    mark_w, mark_h = 371, 205
    s = 452 / mark_w
    tx = (size - mark_w * s) / 2 - 133 * s
    ty = (size - mark_h * s) / 2 - 179 * s
    radius = 104 if rounded else 0
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {size} {size}">'
        f'<rect width="{size}" height="{size}" rx="{radius}" fill="#ffffff"/>'
        f'<g transform="translate({tx:.2f} {ty:.2f}) scale({s:.4f})">{mark_svg("fav", "light")}</g></svg>\n'
    )


def main():
    BRAND.mkdir(parents=True, exist_ok=True)
    outputs = {
        "logo-matsue.svg": stacked("light", "l"),
        "logo-matsue-white.svg": stacked("dark", "w"),
        "logo-matsue-horizontal.svg": horizontal("light", "hl"),
        "logo-matsue-horizontal-white.svg": horizontal("dark", "hw"),
        "simbolo-matsue.svg": symbol("light", "s"),
        "favicon.svg": favicon(),
        "apple-touch-icon.svg": favicon(rounded=False),
    }
    for name, content in outputs.items():
        (BRAND / name).write_text(content, encoding="utf-8")
        print(f"ok: public/brand/{name} ({len(content) // 1024} KB)")


if __name__ == "__main__":
    main()
