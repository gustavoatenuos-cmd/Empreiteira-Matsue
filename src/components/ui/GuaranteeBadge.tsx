import { ShieldDrop } from "./icons";

/** Selo próprio "Compromisso Matsue" — identidade da empresa, não uma certificação externa. */
export function GuaranteeBadge({ className = "", gid = "badge" }: { className?: string; gid?: string }) {
  return (
    <div
      className={`inline-flex items-center gap-3.5 rounded-2xl border border-white/14 bg-abyss/80 py-3 pr-5 pl-3 shadow-[0_20px_44px_-18px_rgba(0,0,0,0.7)] backdrop-blur-md ${className}`}
    >
      <ShieldDrop size={46} gid={gid} />
      <div className="leading-tight">
        <p className="font-display text-[0.6875rem] font-bold tracking-[0.16em] text-cyan uppercase">Compromisso Matsue</p>
        <p className="mt-1 font-display text-[1.0625rem] font-extrabold tracking-[-0.01em] text-white">Só paga se encontrar</p>
      </div>
    </div>
  );
}
