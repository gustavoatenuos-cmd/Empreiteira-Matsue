import Image from "next/image";
import type { BrandAsset } from "@/types";
import { GuaranteeBadge } from "@/components/ui/GuaranteeBadge";

/**
 * Composição do hero: piscina vista de cima, à noite, com iluminação subaquática,
 * cáusticas em movimento lento e um sinal de detecção localizando um ponto.
 * Sem JavaScript: todas as animações são CSS (transform/opacity) e respeitam
 * prefers-reduced-motion. Se houver uma fotografia real em /public/images/hero.webp,
 * ela substitui a água ilustrada e mantém as camadas de detecção.
 */
export function HeroVisual({ photo, photoAlt }: { photo: BrandAsset | null; photoAlt: string }) {
  return (
    <div className="relative h-[440px] overflow-hidden sm:h-[520px] lg:h-full lg:min-h-[640px]" aria-hidden={photo ? undefined : true}>
      {/* Deck (entorno da piscina) */}
      <div className="absolute inset-0 bg-[radial-gradient(120%_90%_at_70%_40%,#0e2f52_0%,#0a2340_45%,#06192d_100%)] lg:[mask-image:linear-gradient(to_right,transparent_0%,black_35%)]" />

      {/* Piscina */}
      <div className="absolute top-[7%] right-[-12%] bottom-[9%] left-[8%] sm:left-[10%] lg:top-[9%] lg:right-[-8%] lg:bottom-[11%] lg:left-[12%]">
        {/* Borda (coping) */}
        <div className="absolute -inset-[10px] rounded-[38px] bg-[linear-gradient(140deg,#2f4f6c_0%,#1a3755_40%,#12304d_100%)] shadow-[0_40px_80px_-30px_rgba(0,0,0,0.8)]" />
        <div className="absolute inset-0 overflow-hidden rounded-[30px]">
          {photo ? (
            <Image src={photo.src} alt={photoAlt} fill priority sizes="(min-width: 1024px) 55vw, 100vw" className="object-cover" />
          ) : (
            <>
              {/* Água: profundidade aumenta para a direita */}
              <div className="absolute inset-0 bg-[linear-gradient(115deg,#0fb3dc_0%,#0a8fd0_26%,#0667b3_58%,#063f7d_100%)]" />
              {/* Revestimento em pastilhas */}
              <div className="tile-grid absolute inset-0 bg-[size:34px_34px] opacity-70" />
              {/* Faixa de borda das pastilhas */}
              <div className="absolute inset-0 rounded-[30px] shadow-[inset_0_0_0_14px_rgba(6,40,86,0.38),inset_0_0_60px_10px_rgba(3,25,60,0.55)]" />
              {/* Iluminação subaquática (refletor na parede esquerda) */}
              <div className="absolute top-[38%] left-[-14%] h-[70%] w-[75%] -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(190,250,255,0.55),rgba(80,220,255,0.18)_55%,transparent)] mix-blend-screen" />
              {/* Cáusticas: duas camadas em direções opostas */}
              <div className="absolute -inset-[560px] animate-drift-slow opacity-[0.18] mix-blend-screen will-change-transform">
                <div className="water-caustics h-full w-full bg-[size:560px_560px]" />
              </div>
              <div className="absolute -inset-[420px] animate-drift opacity-[0.28] mix-blend-screen will-change-transform">
                <div className="water-caustics h-full w-full bg-[size:420px_420px]" />
              </div>
              {/* Reflexo da superfície */}
              <div className="absolute inset-0 bg-[linear-gradient(160deg,rgba(255,255,255,0.16)_0%,transparent_30%,transparent_70%,rgba(255,255,255,0.06)_100%)]" />
            </>
          )}

          {/* Linhas de diagnóstico */}
          <div className="absolute inset-x-0 top-[61%] h-px bg-[repeating-linear-gradient(90deg,rgba(0,200,232,0.75)_0_10px,transparent_10px_16px)] opacity-70" />
          <div className="absolute inset-y-0 left-[46%] w-px bg-[repeating-linear-gradient(180deg,rgba(0,200,232,0.75)_0_10px,transparent_10px_16px)] opacity-70" />
          {/* Régua na borda superior */}
          <div className="absolute inset-x-6 top-4 h-2 bg-[repeating-linear-gradient(90deg,rgba(255,255,255,0.55)_0_1px,transparent_1px_22px)] opacity-60" />
          <div className="absolute inset-y-6 left-4 w-2 bg-[repeating-linear-gradient(180deg,rgba(255,255,255,0.55)_0_1px,transparent_1px_22px)] opacity-60" />

          {/* Sinal de detecção */}
          <div className="absolute top-[61%] left-[46%]">
            {[0, 1, 2].map((i) => (
              <span
                key={i}
                className="absolute top-1/2 left-1/2 -mt-[130px] -ml-[130px] size-[260px] animate-ripple rounded-full border border-cyan/80"
                style={{ animationDelay: `${i * 1.05}s` }}
              />
            ))}
            <span className="absolute top-1/2 left-1/2 -mt-[22px] -ml-[22px] size-11 rounded-full bg-cyan/20 blur-[2px]" />
            <span className="absolute top-1/2 left-1/2 -mt-2 -ml-2 size-4 animate-pin-pulse rounded-full bg-cyan shadow-[0_0_0_4px_rgba(6,25,45,0.55),0_0_24px_6px_rgba(0,200,232,0.8)]" />
            {/* Etiqueta conectada ao ponto */}
            <span className="absolute right-[-0.5px] bottom-[14px] hidden h-[64px] w-[54px] border-t border-r border-white/55 xl:block" />
            <span className="absolute right-[68px] bottom-[64px] hidden rounded-lg xl:block border border-white/20 bg-abyss/75 px-3 py-1.5 text-[0.75rem] font-medium whitespace-nowrap text-white backdrop-blur-sm">
              Ponto de perda localizado
            </span>
          </div>
        </div>
      </div>

      {/* Transição com o conteúdo (desktop) */}
      <div className="pointer-events-none absolute inset-y-0 left-0 hidden w-[22%] bg-gradient-to-r from-abyss via-abyss/70 to-transparent lg:block" />
      {/* Transição inferior (celular) */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-abyss to-transparent lg:hidden" />

      <GuaranteeBadge gid="hero-badge" className="absolute bottom-5 left-5 sm:bottom-8 sm:left-8 lg:bottom-[7%] lg:left-[6%]" />
    </div>
  );
}
