"use client";
import { useEffect, useState, useCallback } from "react";

const KEY = "portfolio-achievements-v1";
const IDS = ["primer-contacto", "explorador-misiones", "maestro-estrategia", "reclutador-curioso", "alianza-formada"] as const;
export type AchievementId = (typeof IDS)[number];

export const ACHIEVEMENTS: { id: AchievementId; label: string }[] = [
  { id: "primer-contacto", label: "Primer Contacto" },
  { id: "explorador-misiones", label: "Explorador de Misiones" },
  { id: "maestro-estrategia", label: "Maestro de Estrategia" },
  { id: "reclutador-curioso", label: "Reclutador Curioso" },
  { id: "alianza-formada", label: "Alianza Formada" },
];

function load(): AchievementId[] {
  try { return JSON.parse(localStorage.getItem(KEY) || "[]"); } catch { return []; }
}
function save(v: AchievementId[]) { localStorage.setItem(KEY, JSON.stringify(v)); }

export function useAchievements() {
  const [unlocked, setUnlocked] = useState<AchievementId[]>([]);
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setUnlocked(load()); setMounted(true); }, []);
  const unlock = useCallback((id: AchievementId) => {
    setUnlocked((prev) => {
      if (prev.includes(id)) return prev;
      const next = [...prev, id];
      save(next);
      window.dispatchEvent(new CustomEvent("achievement-unlocked", { detail: id }));
      return next;
    });
  }, []);
  return { unlocked, unlock, count: unlocked.length, total: IDS.length, allUnlocked: unlocked.length >= IDS.length, mounted };
}