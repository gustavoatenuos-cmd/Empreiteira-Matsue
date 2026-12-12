import "server-only";
import fs from "node:fs";
import path from "node:path";
import type { BrandAsset } from "@/types";

const publicDir = path.join(process.cwd(), "public");

function resolvePublic(publicPath: string): string {
  return path.join(publicDir, publicPath.replace(/^\/+/, ""));
}

export function publicFileExists(publicPath: string): boolean {
  try {
    return fs.statSync(resolvePublic(publicPath)).isFile();
  } catch {
    return false;
  }
}

/** Lê largura/altura de PNG, WebP ou JPEG sem dependências externas. */
function readDimensions(buffer: Buffer): { width: number; height: number } | null {
  // PNG
  if (buffer.length > 24 && buffer.toString("ascii", 1, 4) === "PNG") {
    return { width: buffer.readUInt32BE(16), height: buffer.readUInt32BE(20) };
  }
  // WebP
  if (buffer.length > 30 && buffer.toString("ascii", 0, 4) === "RIFF" && buffer.toString("ascii", 8, 12) === "WEBP") {
    const chunk = buffer.toString("ascii", 12, 16);
    if (chunk === "VP8X") {
      return { width: 1 + buffer.readUIntLE(24, 3), height: 1 + buffer.readUIntLE(27, 3) };
    }
    if (chunk === "VP8 ") {
      return { width: buffer.readUInt16LE(26) & 0x3fff, height: buffer.readUInt16LE(28) & 0x3fff };
    }
    if (chunk === "VP8L") {
      const bits = buffer.readUInt32LE(21);
      return { width: (bits & 0x3fff) + 1, height: ((bits >> 14) & 0x3fff) + 1 };
    }
  }
  // JPEG
  if (buffer[0] === 0xff && buffer[1] === 0xd8) {
    let offset = 2;
    while (offset < buffer.length) {
      if (buffer[offset] !== 0xff) break;
      const marker = buffer[offset + 1] ?? 0;
      const length = buffer.readUInt16BE(offset + 2);
      if (marker >= 0xc0 && marker <= 0xcf && ![0xc4, 0xc8, 0xcc].includes(marker)) {
        return { height: buffer.readUInt16BE(offset + 5), width: buffer.readUInt16BE(offset + 7) };
      }
      offset += 2 + length;
    }
  }
  return null;
}

/** Retorna o asset com dimensões se o arquivo existir em /public; senão null. */
export function getPublicImage(publicPath: string): BrandAsset | null {
  if (!publicFileExists(publicPath)) return null;
  try {
    const dims = readDimensions(fs.readFileSync(resolvePublic(publicPath)));
    if (!dims || dims.width <= 0 || dims.height <= 0) return null;
    return { src: publicPath, ...dims };
  } catch {
    return null;
  }
}
