"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { Menu } from "lucide-react";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { WhatsAppIcon } from "@/components/ui/icons";
import { mainNavigation, sectionIds } from "@/config/navigation";
import { whatsappMessages } from "@/lib/whatsapp";
import { MobileMenu } from "./MobileMenu";

type Props = {
  logoOnDark: ReactNode;
  logoOnLight: ReactNode;
  /** Na home o cabeçalho começa escuro (sobre o hero); nas páginas internas, claro. */
  startDark?: boolean;
};

const trackedIds = mainNavigation.map((item) => item.href.split("#")[1]).filter(Boolean) as string[];

export function Header({ logoOnDark, logoOnLight, startDark = true }: Props) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState<string>(sectionIds.inicio);
  const toggleRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = trackedIds.map((id) => document.getElementById(id)).filter((el): el is HTMLElement => Boolean(el));
    if (!sections.length) return;
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (visible) setActive(visible.target.id);
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: [0, 0.25, 0.5] },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  const light = scrolled || !startDark || menuOpen;

  return (
    <header
      className={`sticky top-0 z-50 transition-[background-color,box-shadow,color] duration-300 ease-out ${
        light
          ? "bg-white/[0.97] text-abyss shadow-[0_1px_0_#dfe7ee,0_10px_30px_-22px_rgba(6,25,45,0.45)] backdrop-blur-md"
          : "on-dark bg-abyss text-white"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1280px] items-center gap-4 px-5 sm:px-8 lg:h-[72px] lg:px-10">
        <Link href="/#inicio" className="relative flex h-10 shrink-0 items-center">
          <span className={`transition-opacity duration-300 ${light ? "opacity-0" : "opacity-100"}`} aria-hidden={light}>
            {logoOnDark}
          </span>
          <span
            className={`absolute inset-y-0 left-0 flex items-center transition-opacity duration-300 ${light ? "opacity-100" : "opacity-0"}`}
            aria-hidden={!light}
          >
            {logoOnLight}
          </span>
        </Link>

        <nav aria-label="Navegação principal" className="mx-auto hidden lg:block">
          <ul className="flex items-center gap-1">
            {mainNavigation.map((item) => {
              const id = item.href.split("#")[1];
              const isActive = startDark && id === active;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive ? "true" : undefined}
                    className={`relative rounded-lg px-2.5 py-2 text-[0.9375rem] font-medium whitespace-nowrap xl:px-3.5 transition-colors after:absolute after:inset-x-2.5 xl:after:inset-x-3.5 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:transition-transform after:duration-300 hover:after:scale-x-100 aria-[current=true]:after:scale-x-100 ${
                      light
                        ? "text-abyss/75 after:bg-brand hover:text-abyss aria-[current=true]:text-abyss"
                        : "text-white/75 after:bg-cyan hover:text-white aria-[current=true]:text-white"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="ml-auto flex items-center gap-2 lg:ml-0">
          <span className="hidden sm:block">
            <WhatsAppButton message={whatsappMessages.header} section="cabecalho" trackLabel="Solicitar orçamento" size="sm">
              Solicitar orçamento
            </WhatsAppButton>
          </span>
          <span className="sm:hidden">
          <WhatsAppButton
            message={whatsappMessages.header}
            section="cabecalho"
            trackLabel="Solicitar orçamento (ícone)"
            size="sm"
            icon={false}
            className="w-11 !px-0"
            ariaLabel="Solicitar orçamento pelo WhatsApp"
          >
            <WhatsAppIcon size={21} />
          </WhatsAppButton>
          </span>
          <button
            ref={toggleRef}
            type="button"
            className={`grid size-11 place-items-center rounded-xl border transition-colors lg:hidden ${
              light ? "border-abyss/12 text-abyss hover:bg-mist" : "border-white/20 text-white hover:bg-white/10"
            }`}
            aria-expanded={menuOpen}
            aria-controls="menu-mobile"
            aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
            onClick={() => setMenuOpen((v) => !v)}
          >
            <Menu size={22} aria-hidden="true" />
          </button>
        </div>
      </div>

      <MobileMenu
        open={menuOpen}
        onClose={() => {
          setMenuOpen(false);
          toggleRef.current?.focus();
        }}
        onNavigate={() => setMenuOpen(false)}
      />
    </header>
  );
}
