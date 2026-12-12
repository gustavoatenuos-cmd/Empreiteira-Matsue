import Link from "next/link";
import { buttonClasses } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <main id="conteudo" className="on-dark grid min-h-svh place-items-center bg-abyss px-6 text-center text-white">
      <div className="max-w-md">
        <p className="eyebrow">Página não encontrada</p>
        <h1 className="mt-4 text-[2.25rem] leading-tight font-extrabold tracking-[-0.03em] text-white">Este endereço não existe.</h1>
        <p className="mt-4 text-white/70">O link pode ter mudado. Volte para a página inicial para falar com a Matsue.</p>
        <Link href="/" className={buttonClasses("primary", "lg", "mt-8")}>
          Ir para a página inicial
        </Link>
      </div>
    </main>
  );
}
