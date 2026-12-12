import Image from "next/image";
import { company, media } from "@/config/company";

type Props = {
  /** "dark" = logo colorido para fundo claro; "light" = versão clara para fundo escuro. */
  tone: "dark" | "light";
  /** "horizontal" (cabeçalho) ou "stacked" (logo completo, símbolo acima do nome). */
  variant?: "horizontal" | "stacked";
  className?: string;
  priority?: boolean;
};

const sizes = {
  horizontal: { width: 1040, height: 218 },
  stacked: { width: 399, height: 321 },
} as const;

/** Logotipo oficial da Empreiteira Matsue em SVG (textos em curvas, sem depender de fontes). */
export function Logo({ tone, variant = "horizontal", className = "", priority = false }: Props) {
  const src =
    variant === "horizontal"
      ? tone === "light"
        ? media.logoHorizontalWhite
        : media.logoHorizontal
      : tone === "light"
        ? media.logoStackedWhite
        : media.logoStacked;
  const { width, height } = sizes[variant];
  return (
    <Image
      src={src}
      alt={`${company.name} — Especialista em piscinas`}
      width={width}
      height={height}
      unoptimized
      priority={priority}
      className={`w-auto max-w-none ${variant === "horizontal" ? "h-9 sm:h-11 lg:h-12" : "h-32"} ${className}`}
    />
  );
}
