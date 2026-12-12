"use client";

import type { ReactNode } from "react";
import { openDiagnostic } from "@/lib/events";
import { buttonClasses, type ButtonSize, type ButtonVariant } from "@/components/ui/Button";

type Props = { source: string; children: ReactNode; variant?: ButtonVariant; size?: ButtonSize; className?: string };

export function DiagnosticTrigger({ source, children, variant = "outline-dark", size = "md", className = "" }: Props) {
  return (
    <button type="button" className={buttonClasses(variant, size, className)} aria-haspopup="dialog" onClick={() => openDiagnostic(source)}>
      {children}
    </button>
  );
}
