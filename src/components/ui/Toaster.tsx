"use client";

import { useEffect, useState } from "react";
import { TOAST_EVENT } from "@/lib/events";

/** Avisos curtos e não bloqueantes (ex.: WhatsApp ainda não configurado). */
export function Toaster() {
  const [message, setMessage] = useState<string | null>(null);

  useEffect(() => {
    let timer: ReturnType<typeof setTimeout> | undefined;
    const onToast = (event: Event) => {
      const detail = (event as CustomEvent<string>).detail;
      setMessage(detail);
      if (timer) clearTimeout(timer);
      timer = setTimeout(() => setMessage(null), 5000);
    };
    window.addEventListener(TOAST_EVENT, onToast);
    return () => {
      window.removeEventListener(TOAST_EVENT, onToast);
      if (timer) clearTimeout(timer);
    };
  }, []);

  return (
    <div aria-live="polite" role="status" className="pointer-events-none fixed inset-x-0 bottom-24 z-[70] flex justify-center px-4 md:bottom-8">
      {message ? (
        <p className="pointer-events-auto max-w-md rounded-xl bg-abyss px-5 py-3.5 text-center text-sm text-white shadow-[0_18px_40px_-16px_rgba(6,25,45,0.65)] ring-1 ring-white/10">
          {message}
        </p>
      ) : null}
    </div>
  );
}
