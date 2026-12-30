"use client";
import { useState } from "react";
import { usePortfolio } from "@/lib/store/PortfolioContext";
import { useAchievements } from "@/lib/hooks/useAchievements";
import { motion, AnimatePresence } from "framer-motion";
import type { Project } from "@/lib/types";

export default function Projects() {
  const { data } = usePortfolio();
  const { unlock } = useAchievements();
  const [selected, setSelected] = useState<Project | null>(null);
  const [opened, setOpened] = useState<Set<string>>(new Set());
  const open = (p: Project) => {
    setSelected(p);
    setOpened((prev) => {
      const next = new Set(prev); next.add(p.id);
      if (next.size >= 2) unlock("explorador-misiones");
      return next;
    });
  };
  return (
    <section id="proyectos" className="max-w-6xl mx-auto px-4 py-20">
      <h2 className="text-3xl font-bold mb-8 text-[#38BDF8]">Misiones</h2>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {data.projects.map((p) => (
          <button key={p.id} onClick={() => open(p)} className="text-left p-5 rounded-lg bg-[#111827] neon-border hover:glow transition">
            <div className="flex justify-between items-start mb-2">
              <h3 className="font-semibold">{p.title}</h3>
              <span className="text-xs px-2 py-0.5 rounded bg-[#1E293B] text-[#38BDF8]">{p.role}</span>
            </div>
            <p className="text-sm text-slate-400 mb-3">{p.impact}</p>
            <div className="h-1.5 bg-[#1E293B] rounded">
              <div className="h-full bg-[#38BDF8] rounded" style={{ width: `${p.progress}%` }} />
            </div>
          </button>
        ))}
      </div>
      <AnimatePresence>
        {selected && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4" onClick={() => setSelected(null)}>
            <motion.div initial={{ scale: 0.9 }} animate={{ scale: 1 }} exit={{ scale: 0.9 }} className="bg-[#0B0F19] border border-[rgba(56,189,248,0.3)] rounded-lg max-w-lg w-full p-6" onClick={(e) => e.stopPropagation()}>
              <h3 className="text-2xl font-bold mb-4 text-[#38BDF8]">{selected.title}</h3>
              <div className="space-y-3 text-sm">
                <div><strong className="text-[#38BDF8]">El Jefe Final:</strong> {selected.challenge}</div>
                <div><strong className="text-[#38BDF8]">Equipamiento:</strong> {selected.stack.join(", ")}</div>
                <div><strong className="text-[#38BDF8]">Recompensa:</strong> {selected.reward}</div>
              </div>
              {selected.url && (
                <a href={selected.url} target="_blank" rel="noreferrer" className="mt-4 inline-block px-4 py-2 rounded bg-[#38BDF8] text-[#0B0F19] font-semibold">Visitar</a>
              )}
              <button onClick={() => setSelected(null)} className="mt-4 ml-2 px-4 py-2 rounded border border-slate-600">Cerrar</button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}