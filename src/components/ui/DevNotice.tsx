"use client";

import { useState } from "react";

/** Lista de pendências visível apenas em desenvolvimento (começa recolhida). */
export function DevNotice({ items }: { items: string[] }) {
  const [open, setOpen] = useState(false);
  if (process.env.NODE_ENV !== "development" || items.length === 0) return null;
  return (
    <aside className="fixed bottom-20 left-3 z-[80] max-w-xs text-[0.8125rem] text-amber-950">
      {open ? (
        <div className="rounded-xl border border-amber-300 bg-amber-50 p-4 shadow-lg">
          <div className="flex items-start justify-between gap-3">
            <p className="font-bold">Pendências (só em desenvolvimento)</p>
            <button type="button" className="text-amber-800 underline" onClick={() => setOpen(false)}>
              Recolher
            </button>
          </div>
          <ul className="mt-2 list-disc space-y-1 pl-4">
            {items.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="rounded-full border border-amber-300 bg-amber-50 px-3 py-1.5 font-semibold shadow-md"
        >
          {items.length} pendências de configuração
        </button>
      )}
    </aside>
  );
}
