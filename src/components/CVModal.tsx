"use client";
import { useEffect } from "react";
import { usePortfolio } from "@/lib/store/PortfolioContext";
import { useAchievements } from "@/lib/hooks/useAchievements";

export default function CVModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { data } = usePortfolio();
  const { unlock } = useAchievements();
  useEffect(() => { if (open) unlock("reclutador-curioso"); }, [open, unlock]);
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4" onClick={onClose}>
      <div className="bg-white text-black rounded-lg max-w-2xl w-full p-8 max-h-[90vh] overflow-auto" onClick={(e) => e.stopPropagation()}>
        <h2 className="text-2xl font-bold mb-2">{data.hero.name}</h2>
        <p className="text-sm text-gray-600 mb-4">{data.hero.subtitle}</p>
        <p className="mb-4">{data.contact.executiveSummary}</p>
        <h3 className="font-bold mt-4 mb-2">Experiencia clave</h3>
        {data.experience.map((e) => (
          <div key={e.id} className="mb-3">
            <div className="font-semibold">{e.role} — {e.company}</div>
            <div className="text-sm text-gray-500">{e.period}</div>
            <ul className="list-disc ml-5 text-sm">{e.bullets.map((b, i) => <li key={i}>{b}</li>)}</ul>
          </div>
        ))}
        <h3 className="font-bold mt-4 mb-2">Stack principal</h3>
        <p className="text-sm">{data.skills.slice(0, 12).map((s) => s.name).join(" • ")}</p>
        <div className="mt-6 flex gap-3 flex-wrap">
          <a href={data.contact.cvUrl} className="px-4 py-2 rounded bg-black text-white">Descargar CV</a>
          <a href={data.contact.linkedin} target="_blank" rel="noreferrer" className="px-4 py-2 rounded border">LinkedIn</a>
          <a href={`mailto:${data.contact.email}`} className="px-4 py-2 rounded border">Email</a>
          <a href={data.contact.whatsapp} target="_blank" rel="noreferrer" className="px-4 py-2 rounded border">WhatsApp</a>
        </div>
        <button onClick={onClose} className="mt-4 text-sm text-gray-500">Cerrar</button>
      </div>
    </div>
  );
}