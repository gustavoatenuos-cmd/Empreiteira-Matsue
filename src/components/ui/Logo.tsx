import Image from "next/image";
import { company, media } from "@/config/company";
import { getPublicImage } from "@/lib/assets";

type Props = {
  /** "dark" = logo para fundo claro; "light" = versão branca para fundo escuro. */
  tone: "dark" | "light";
  height?: number;
  priority?: boolean;
};

/**
 * Usa o logotipo oficial quando os arquivos existem em /public/brand.
 * Sem os arquivos, exibe uma representação tipográfica provisória (sem imagem quebrada).
 */
export function Logo({ tone, height = 40, priority = false }: Props) {
  const asset = getPublicImage(tone === "light" ? media.logoWhite : media.logo);

  if (asset) {
    const width = Math.round((asset.width / asset.height) * height);
    return (
      <Image
        src={asset.src}
        alt={company.name}
        width={width}
        height={height}
        priority={priority}
        className="h-auto max-h-full w-auto"
        style={{ height }}
      />
    );
  }

  return (
    <span className={`flex flex-col leading-none ${tone === "light" ? "text-white" : "text-abyss"}`}>
      <span className="font-display text-[0.625rem] font-semibold tracking-[0.32em] uppercase opacity-75">Empreiteira</span>{" "}
      <span className="mt-0.5 font-display text-[1.375rem] font-extrabold tracking-[-0.03em]">Matsue</span>
    </span>
  );
}
