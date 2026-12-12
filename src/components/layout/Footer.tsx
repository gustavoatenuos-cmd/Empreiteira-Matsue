import Link from "next/link";
import type { ReactNode } from "react";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { ConsentPreferencesLink } from "@/components/ui/ConsentBanner";
import { ContactLink } from "@/components/ui/ContactLink";
import { company } from "@/config/company";
import { hasTracking } from "@/config/analytics";
import { legalNavigation, mainNavigation } from "@/config/navigation";
import { formatCnpj, formatPhoneBR } from "@/lib/format";
import { isWhatsAppConfigured, whatsappMessages } from "@/lib/whatsapp";
import { CurrentYear } from "./CurrentYear";

function InstagramIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="3.9" />
      <circle cx="17.2" cy="6.8" r="0.6" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function Footer({ logo }: { logo: ReactNode }) {
  const region = [company.city, company.state].filter(Boolean).join("/");
  const areas = company.serviceAreas.length ? company.serviceAreas.join(", ") : "";
  const contacts: { key: string; node: ReactNode }[] = [];

  if (company.phone) {
    contacts.push({
      key: "phone",
      node: (
        <ContactLink href={`tel:+${company.phone.replace(/\D/g, "").replace(/^(?!55)/, "55")}`} kind="telefone">
          <Phone size={17} aria-hidden="true" />
          {formatPhoneBR(company.phone)}
        </ContactLink>
      ),
    });
  }
  if (company.email) {
    contacts.push({
      key: "email",
      node: (
        <ContactLink href={`mailto:${company.email}`} kind="email">
          <Mail size={17} aria-hidden="true" />
          {company.email}
        </ContactLink>
      ),
    });
  }
  if (company.instagram) {
    contacts.push({
      key: "instagram",
      node: (
        <ContactLink href={`https://www.instagram.com/${company.instagram.replace(/^@/, "")}/`} kind="instagram" external>
          <InstagramIcon />@{company.instagram.replace(/^@/, "")}
        </ContactLink>
      ),
    });
  }

  const year = new Date().getFullYear();

  return (
    <footer id="contato" className="on-dark relative overflow-hidden bg-abyss text-white/70">
      <div className="mx-auto max-w-[1280px] px-5 pt-16 pb-28 sm:px-8 md:pb-10 lg:px-10 lg:pt-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1.2fr]">
          <div className="max-w-sm">
            {logo}
            <p className="mt-5 text-[0.9375rem] leading-relaxed">
              Especialistas na identificação e localização de vazamentos em piscinas. Você só paga pelo serviço de detecção se encontrarmos o
              vazamento.
            </p>
            {isWhatsAppConfigured() ? (
              <WhatsAppButton message={whatsappMessages.floating} section="rodape" trackLabel="WhatsApp do rodapé" size="sm" className="mt-6">
                Falar pelo WhatsApp
              </WhatsAppButton>
            ) : null}
          </div>

          <nav aria-label="Rodapé">
            <p className="font-display text-sm font-bold text-white">Navegação</p>
            <ul className="mt-3 grid text-[0.9375rem]">
              {mainNavigation.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="inline-flex min-h-10 items-center transition-colors hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="font-display text-sm font-bold text-white">Atendimento</p>
            <ul className="mt-4 grid gap-3 text-[0.9375rem]">
              {contacts.map((c) => (
                <li key={c.key}>{c.node}</li>
              ))}
              {region || areas ? (
                <li className="flex gap-2.5">
                  <MapPin size={17} className="mt-0.5 shrink-0" aria-hidden="true" />
                  <span>
                    {region ? <span className="block">{region}</span> : null}
                    {areas ? <span className="block">Atendemos: {areas}</span> : null}
                  </span>
                </li>
              ) : null}
              {company.businessHours ? (
                <li className="flex gap-2.5">
                  <Clock size={17} className="mt-0.5 shrink-0" aria-hidden="true" />
                  <span>{company.businessHours}</span>
                </li>
              ) : null}
              {contacts.length === 0 && !region && !areas && !company.businessHours ? (
                <li>Atendimento pelo WhatsApp.</li>
              ) : null}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/10 pt-6 text-[0.8125rem] text-white/55 md:flex-row md:items-center md:justify-between">
          <p>
            © <CurrentYear fallback={year} /> {company.name}.{company.cnpj ? ` CNPJ ${formatCnpj(company.cnpj)}.` : ""} Todos os direitos
            reservados.
          </p>
          <ul className="flex flex-wrap gap-x-5">
            {legalNavigation.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="inline-flex min-h-10 items-center transition-colors hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
            {hasTracking ? (
              <li>
                <ConsentPreferencesLink />
              </li>
            ) : null}
          </ul>
        </div>
      </div>
    </footer>
  );
}
