"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { trackOnce } from "@/lib/analytics";
import { captureAttribution } from "@/lib/attribution";

/** Captura UTMs/gclid/fbclid, registra page_view e profundidade de rolagem (50% e 90%). */
export function AnalyticsBootstrap() {
  const pathname = usePathname();

  useEffect(() => {
    captureAttribution();
    trackOnce("page_view", { section: "pagina" }, `page_view:${pathname}`);

    const onScroll = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      if (max <= 0) return;
      const ratio = window.scrollY / max;
      if (ratio >= 0.5) trackOnce("scroll_50", { section: "pagina" }, `scroll_50:${pathname}`);
      if (ratio >= 0.9) trackOnce("scroll_90", { section: "pagina" }, `scroll_90:${pathname}`);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  return null;
}
