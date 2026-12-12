"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import { LinkButton } from "@/components/ui/Button";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { mainNavigation, sectionIds } from "@/config/navigation";
import { whatsappMessages } from "@/lib/whatsapp";

type Props = { open: boolean; onClose: () => void; onNavigate: () => void };

export function MobileMenu({ open, onClose, onNavigate }: Props) {
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const panel = panelRef.current;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const focusables = () =>
      Array.from(panel?.querySelectorAll<HTMLElement>('a[href], button:not([disabled])') ?? []).filter((el) => el.offsetParent !== null);
    focusables()[0]?.focus();

    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== "Tab") return;
      const items = focusables();
      const first = items[0];
      const last = items[items.length - 1];
      if (!first || !last) return;
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  if (!open) return null;

  return createPortal(
    <div
      id="menu-mobile"
      ref={panelRef}
      role="dialog"
      aria-modal="true"
      aria-label="Menu"
      className="fixed inset-x-0 top-0 bottom-0 z-[60] overflow-y-auto bg-white lg:hidden"
    >
      <div className="flex h-16 items-center justify-between border-b border-line px-5 sm:px-8">
        <span className="font-display text-sm font-bold tracking-[0.14em] text-slate uppercase">Menu</span>
        <button
          type="button"
          onClick={onClose}
          className="grid size-11 place-items-center rounded-xl border border-abyss/12 text-abyss hover:bg-mist"
          aria-label="Fechar menu"
        >
          <X size={22} aria-hidden="true" />
        </button>
      </div>
      <nav aria-label="Navegação principal (celular)" className="px-5 pt-4 pb-8 sm:px-8">
        <ul className="divide-y divide-line">
          {mainNavigation.map((item) => (
            <li key={item.href}>
              <Link
                href={item.href}
                onClick={onNavigate}
                className="flex min-h-14 items-center justify-between py-3 font-display text-[1.375rem] font-bold tracking-[-0.02em] text-abyss"
              >
                {item.label}
                <span aria-hidden="true" className="size-1.5 rounded-full bg-cyan" />
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-8 grid gap-3">
          <WhatsAppButton message={whatsappMessages.header} section="menu_mobile" trackLabel="Solicitar orçamento" size="lg" onClick={onNavigate}>
            Solicitar orçamento
          </WhatsAppButton>
          <LinkButton href={`/#${sectionIds.calculadora}`} variant="outline-dark" size="lg" onClick={onNavigate}>
            Calcular minha perda de água
          </LinkButton>
        </div>
        <p className="mt-6 text-sm text-slate">Você só paga se encontrarmos o vazamento.</p>
      </nav>
    </div>,
    document.body,
  );
}
