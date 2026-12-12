"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { Calculator } from "lucide-react";
import { sectionIds } from "@/config/navigation";
import { whatsappMessages } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./icons";
import { WhatsAppButton } from "./WhatsAppButton";

/**
 * Celular: barra inferior de conversão após a primeira dobra.
 * Desktop: botão flutuante do WhatsApp. Nunca aparecem juntos.
 */
export function ConversionDock() {
  const [visible, setVisible] = useState(false);
  const [nearEnd, setNearEnd] = useState(false);

  useEffect(() => {
    const hero = document.getElementById(sectionIds.inicio);
    const footer = document.getElementById(sectionIds.contato);
    const observers: IntersectionObserver[] = [];
    if (hero) {
      const o = new IntersectionObserver(([entry]) => setVisible(!entry?.isIntersecting), { threshold: 0 });
      o.observe(hero);
      observers.push(o);
    } else {
      const frame = requestAnimationFrame(() => setVisible(true));
      return () => cancelAnimationFrame(frame);
    }
    if (footer) {
      const o = new IntersectionObserver(([entry]) => setNearEnd(Boolean(entry?.isIntersecting)), { threshold: 0.15 });
      o.observe(footer);
      observers.push(o);
    }
    return () => observers.forEach((o) => o.disconnect());
  }, []);

  const show = visible;

  return (
    <>
      {/* Celular */}
      <div
        className={`fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white/[0.97] px-3 pt-2.5 pb-[max(0.625rem,env(safe-area-inset-bottom))] shadow-[0_-12px_30px_-18px_rgba(6,25,45,0.35)] backdrop-blur-md transition-transform duration-300 ease-out md:hidden ${
          show ? "translate-y-0" : "pointer-events-none translate-y-full"
        }`}
        aria-hidden={!show}
        inert={!show}
      >
        <div className="mx-auto flex max-w-md gap-2">
          <Link
            href={`/#${sectionIds.calculadora}`}
            className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-xl border border-abyss/15 px-3 font-display text-[0.875rem] font-bold whitespace-nowrap text-abyss"
          >
            <Calculator size={18} aria-hidden="true" />
            Calcular perda
          </Link>
          <WhatsAppButton message={whatsappMessages.floating} section="barra_mobile" trackLabel="Falar no WhatsApp" size="sm" className="min-h-12 flex-[1.3] !px-3 !text-[0.875rem]">
            Falar no WhatsApp
          </WhatsAppButton>
        </div>
      </div>

      {/* Desktop */}
      <div
        className={`fixed right-6 bottom-6 z-40 hidden transition-[opacity,transform] duration-300 ease-out md:block ${
          show && !nearEnd ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-3 opacity-0"
        }`}
        aria-hidden={!(show && !nearEnd)}
        inert={!(show && !nearEnd)}
      >
        <WhatsAppButton
          message={whatsappMessages.floating}
          section="whatsapp_flutuante"
          trackLabel="WhatsApp flutuante"
          icon={false}
          className="group !min-h-14 !rounded-full !pr-5 !pl-4"
          ariaLabel="Falar com a Matsue pelo WhatsApp"
        >
          <span className="flex items-center gap-2.5">
            <WhatsAppIcon size={26} />
            <span className="text-[0.9375rem]">Fale conosco</span>
          </span>
        </WhatsAppButton>
      </div>
    </>
  );
}
