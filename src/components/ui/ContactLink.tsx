"use client";

import type { ReactNode } from "react";
import { track } from "@/lib/analytics";

type Props = { href: string; kind: string; external?: boolean; children: ReactNode };

export function ContactLink({ href, kind, external = false, children }: Props) {
  return (
    <a
      href={href}
      className="inline-flex items-center gap-2.5 transition-colors hover:text-white"
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      onClick={() => track("contact_click", { section: "rodape", button: kind })}
    >
      {children}
    </a>
  );
}
