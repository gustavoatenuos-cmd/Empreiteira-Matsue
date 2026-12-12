"""
Gera instâncias estáticas da Manrope (SIL Open Font License) para a imagem Open Graph.
O gerador de imagens do Next (Satori) não lê WOFF2 variável.

Uso: pip install fonttools brotli && python3 scripts/generate-og-fonts.py
"""

from pathlib import Path

from fontTools.ttLib import TTFont
from fontTools.varLib import instancer

root = Path(__file__).resolve().parent.parent
src = root / "node_modules/@fontsource-variable/manrope/files/manrope-latin-wght-normal.woff2"
for weight, name in [(800, "ExtraBold"), (600, "SemiBold")]:
    font = instancer.instantiateVariableFont(TTFont(src), {"wght": weight})
    font.flavor = None
    out = root / f"src/app/_og/Manrope-{name}.ttf"
    font.save(out)
    print(f"ok: {out}")
