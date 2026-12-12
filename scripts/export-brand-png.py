"""
Exporta as versões PNG/ICO do logotipo a partir dos SVGs em public/brand (usa o Chrome via Playwright).

Uso: pip install playwright pillow && python3 scripts/export-brand-png.py
"""

import asyncio
import io
from pathlib import Path

from PIL import Image
from playwright.async_api import async_playwright

ROOT = Path(__file__).resolve().parent.parent
BRAND = ROOT / "public" / "brand"

# arquivo de saída: (svg de origem, largura, altura)
EXPORTS = {
    "logo-matsue.png": ("logo-matsue.svg", 1200, 965),
    "logo-matsue-white.png": ("logo-matsue-white.svg", 1200, 965),
    "logo-matsue-horizontal.png": ("logo-matsue-horizontal.svg", 1560, 327),
    "favicon.png": ("favicon.svg", 512, 512),
    "icon-192.png": ("favicon.svg", 192, 192),
    "apple-touch-icon.png": ("apple-touch-icon.svg", 180, 180),
}


async def render(page, svg_name: str, width: int, height: int) -> bytes:
    svg = (BRAND / svg_name).read_text(encoding="utf-8").replace("<svg ", '<svg width="100%" height="100%" ', 1)
    await page.set_viewport_size({"width": width, "height": height})
    await page.set_content(f"<html><body style='margin:0'><div style='width:{width}px;height:{height}px'>{svg}</div></body></html>")
    return await page.screenshot(omit_background=True)


async def main() -> None:
    async with async_playwright() as p:
        browser = await p.chromium.launch(executable_path=__import__("os").environ.get("CHROME_PATH") or None)
        page = await browser.new_page()
        for out, (svg_name, w, h) in EXPORTS.items():
            (BRAND / out).write_bytes(await render(page, svg_name, w, h))
            print(f"ok: public/brand/{out}")
        ico_src = Image.open(io.BytesIO(await render(page, "favicon.svg", 256, 256))).convert("RGBA")
        ico_src.save(ROOT / "src" / "app" / "favicon.ico", sizes=[(16, 16), (32, 32), (48, 48)])
        print("ok: src/app/favicon.ico")
        await browser.close()


asyncio.run(main())
