"use client";
import { useState } from "react";
import { usePortfolio } from "@/lib/store/PortfolioContext";
import { useAchievements } from "@/lib/hooks/useAchievements";
import { SKILL_BRANCHES } from "@/lib/types";
import type { SkillNode } from "@/lib/types";

export default function SkillTree() {
  const { data } = usePortfolio();
  const { unlock } = useAchievements();
  const [active, setActive] = useState<SkillNode | null>(null);
  const [opened, setOpened] = useState<Set<string>>(new Set());
  const select = (s: SkillNode) => {
    setActive(s);
    setOpened((prev) => {
      const next = new Set(prev); next.add(s.id);
      if (next.size >= 2) unlock("maestro-estrategia");
      return next;
    });
  };
  return (
    <section id="habilidades" className="max-w-6xl mx-auto px-4 py-20">
      <h2 className="text-3xl font-bold mb-8 text-[#38BDF8]">Skill Tree</h2>
      <div className="grid md:grid-cols-2 gap-6">
        {SKILL_BRANCHES.map((b) => (
          <div key={b.id} className="p-4 rounded-lg bg-[#111827] neon-border">
            <h3 className="font-semibold mb-3" style={{ color: b.color }}>{b.label}</h3>
            <div className="flex flex-wrap gap-2">
              {data.skills.filter((s) => s.branch === b.id).map((s) => (
                <button key={s.id} onClick={() => select(s)} className="px-3 py-1.5 text-xs rounded bg-[#1E293B] hover:bg-[#38BDF8] hover:text-[#0B0F19] transition">{s.name}</button>
              ))}
            </div>
          </div>
        ))}
      </div>
      {active && (
        <div className="mt-6 p-5 rounded-lg bg-[#111827] neon-border">
          <h4 className="font-bold text-[#38BDF8] mb-2">{active.name}</h4>
          <div className="h-2 bg-[#1E293B] rounded mb-2"><div className="h-full bg-[#38BDF8] rounded" style={{ width: `${active.level}%` }} /></div>
          <p className="text-sm text-slate-300">{active.realCase}</p>
          <button onClick={() => setActive(null)} className="mt-3 text-xs text-slate-400">Cerrar</button>
        </div>
      )}
    </section>
  );
}