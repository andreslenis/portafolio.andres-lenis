"use client";
import { useState } from "react";
import { useAchievements } from "@/lib/hooks/useAchievements";
import { usePortfolio } from "@/lib/store/PortfolioContext";

export default function Achievements() {
  const { unlocked, count, total, allUnlocked } = useAchievements();
  const { data } = usePortfolio();
  const [open, setOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  // listen for unlocks to show toast
  if (typeof window !== "undefined") {
    // register once
  }

  return (
    <>
      <button onClick={() => setOpen(true)} className="fixed bottom-4 left-4 z-40 px-3 py-1.5 rounded-full bg-[#111827] neon-border text-xs hover:bg-[#1E293B]">
        🏆 Logros: {count}/{total} · Contacto
      </button>
      {allUnlocked && (
        <div className="fixed bottom-16 left-4 z-40 max-w-xs p-3 rounded bg-[#111827] neon-border text-xs">
          <div className="font-semibold text-[#38BDF8] mb-1">Recompensa Final / Alianza Desbloqueada</div>
          <div className="text-slate-300 mb-2">Exploraste el portafolio completo ({count}/{total}).</div>
          <div className="flex gap-2 flex-wrap">
            <a href={data.contact.whatsapp} target="_blank" rel="noreferrer" className="px-2 py-1 rounded bg-[#38BDF8] text-[#0B0F19]">WhatsApp</a>
            <a href={`mailto:${data.contact.email}?subject=Logros%20${count}/${total}`} className="px-2 py-1 rounded border border-[#38BDF8]">Email</a>
          </div>
        </div>
      )}
      {open && (
        <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4" onClick={() => setOpen(false)}>
          <div className="bg-[#0B0F19] neon-border rounded-lg max-w-md w-full p-6" onClick={(e) => e.stopPropagation()}>
            <h3 className="text-[#38BDF8] font-bold mb-3">Logros ({count}/{total})</h3>
            <ul className="space-y-2 text-sm">
              {ACHIEVEMENTS.map((a) => (
                <li key={a.id} className={unlocked.includes(a.id) ? "text-[#38BDF8]" : "text-slate-500"}>
                  {unlocked.includes(a.id) ? "✓" : "○"} {a.label}
                </li>
              ))}
            </ul>
            {allUnlocked && (
              <div className="mt-4 p-3 rounded bg-[#1E293B]">
                <div className="font-semibold text-[#38BDF8] mb-2">Recompensa Final / Alianza Desbloqueada</div>
                <p className="text-xs text-slate-300 mb-2">Exploraste todo el portafolio. ¡Hablemos!</p>
                <div className="flex gap-2 flex-wrap">
                  <a href={`${data.contact.whatsapp}?text=${encodeURIComponent(`Hola Andrés, exploré tu portafolio (Logros: ${count}/${total}) y me interesa conversar sobre...`)}`} target="_blank" rel="noreferrer" className="px-3 py-1 rounded bg-[#38BDF8] text-[#0B0F19] text-xs">WhatsApp</a>
                  <a href={`mailto:${data.contact.email}?subject=Logros%20${count}/${total}&body=${encodeURIComponent(`Hola Andrés, exploré tu portafolio (Logros: ${count}/${total}) y me interesa conversar sobre...`)}`} className="px-3 py-1 rounded border border-[#38BDF8] text-xs">Email</a>
                </div>
              </div>
            )}
            <button onClick={() => setOpen(false)} className="mt-4 text-xs text-slate-400">Cerrar</button>
          </div>
        </div>
      )}
    </>
  );
}

import { ACHIEVEMENTS } from "@/lib/hooks/useAchievements";