import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const alt = "Empreiteira Matsue — Caça-vazamentos em piscinas. Você só paga se encontrarmos o vazamento.";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

/** Imagem de compartilhamento (Open Graph / Twitter), gerada no build. */
export default async function OpengraphImage() {
  // Manrope (SIL Open Font License) em instâncias estáticas, geradas a partir do pacote @fontsource-variable/manrope.
  const [extraBold, semiBold] = await Promise.all([
    readFile(join(process.cwd(), "src/app/_og/Manrope-ExtraBold.ttf")),
    readFile(join(process.cwd(), "src/app/_og/Manrope-SemiBold.ttf")),
  ]);
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "linear-gradient(135deg, #06192D 0%, #0B2545 60%, #0A4F86 100%)",
          color: "#FFFFFF",
          fontFamily: "Manrope",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontSize: 24, fontWeight: 600, color: "#00C8E8", letterSpacing: 3 }}>
          <div style={{ width: 44, height: 2, background: "#00C8E8" }} />
          ESPECIALISTAS EM CAÇA-VAZAMENTOS EM PISCINAS
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 84, fontWeight: 800, lineHeight: 1.02, letterSpacing: -2 }}>Sua piscina está</div>
          <div style={{ fontSize: 84, fontWeight: 800, lineHeight: 1.02, letterSpacing: -2 }}>perdendo água?</div>
          <div style={{ marginTop: 28, fontSize: 40, fontWeight: 800, color: "#00C8E8" }}>Você só paga se encontrarmos o vazamento.</div>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", fontSize: 28, color: "rgba(255,255,255,0.8)" }}>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span style={{ fontSize: 18, fontWeight: 600, letterSpacing: 6, opacity: 0.75 }}>EMPREITEIRA</span>
            <span style={{ fontSize: 40, fontWeight: 800, color: "#FFFFFF" }}>Matsue</span>
          </div>
          <div style={{ display: "flex", fontWeight: 600 }}>Atendimento pelo WhatsApp</div>
        </div>
      </div>
    ),
    {
      ...size,
      fonts: [
        { name: "Manrope", data: extraBold, weight: 800, style: "normal" },
        { name: "Manrope", data: semiBold, weight: 600, style: "normal" },
      ],
    },
  );
}
