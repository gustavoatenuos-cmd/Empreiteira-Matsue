import type { ReactNode } from "react";

type Props = {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  id?: string;
  align?: "left" | "center";
  dark?: boolean;
  className?: string;
};

export function SectionTitle({ eyebrow, title, description, id, align = "left", dark = false, className = "" }: Props) {
  const center = align === "center";
  return (
    <div className={`${center ? "mx-auto text-center" : ""} max-w-2xl ${className}`}>
      {eyebrow ? <p className={`eyebrow ${dark ? "eyebrow-dark" : ""}`}>{eyebrow}</p> : null}
      <h2
        id={id}
        className={`mt-4 text-[clamp(1.875rem,2.2vw+1.1rem,2.875rem)] leading-[1.08] font-extrabold tracking-[-0.025em] ${
          dark ? "text-white" : "text-abyss"
        }`}
      >
        {title}
      </h2>
      {description ? (
        <p className={`mt-5 text-[1.0625rem] leading-relaxed ${dark ? "text-white/72" : "text-slate"}`}>{description}</p>
      ) : null}
    </div>
  );
}
