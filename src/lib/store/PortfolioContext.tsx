"use client";
import { createContext, useContext, useEffect, useState, ReactNode } from "react";
import { DEFAULT_DATA } from "@/lib/defaultData";
import type { PortfolioData, Project, SkillNode, Experience } from "@/lib/types";

type Ctx = {
  data: PortfolioData;
  setData: (d: PortfolioData) => void;
  updateHero: (h: PortfolioData["hero"]) => void;
  updateContact: (c: PortfolioData["contact"]) => void;
  setProjects: (p: Project[]) => void;
  setSkills: (s: SkillNode[]) => void;
  setExperience: (e: Experience[]) => void;
  setPin: (p: string) => void;
  reset: () => void;
  exportJson: () => string;
  importJson: (s: string) => boolean;
};

const STORAGE_KEY = "portfolio-data-v2";
const PortfolioContext = createContext<Ctx | null>(null);

export function PortfolioProvider({ children }: { children: ReactNode }) {
  const [data, setDataState] = useState<PortfolioData>(DEFAULT_DATA);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as PortfolioData;
        setDataState({ ...DEFAULT_DATA, ...parsed, contact: { ...DEFAULT_DATA.contact, ...parsed.contact }, hero: { ...DEFAULT_DATA.hero, ...parsed.hero } });
      }
    } catch {}
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted) localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }, [data, mounted]);

  const setData = (d: PortfolioData) => setDataState(d);

  const ctx: Ctx = {
    data,
    setData: setDataState,
    updateHero: (h) => setDataState((p) => ({ ...p, hero: h })),
    updateContact: (c) => setDataState((p) => ({ ...p, contact: c })),
    setProjects: (p) => setDataState((prev) => ({ ...prev, projects: p })),
    setSkills: (s) => setDataState((prev) => ({ ...prev, skills: s })),
    setExperience: (e) => setDataState((prev) => ({ ...prev, experience: e })),
    setPin: (pin) => setDataState((prev) => ({ ...prev, adminPin: pin })),
    reset: () => setDataState(DEFAULT_DATA),
    exportJson: () => JSON.stringify(data, null, 2),
    importJson: (s) => {
      try {
        const parsed = JSON.parse(s) as PortfolioData;
        if (!parsed.hero || !Array.isArray(parsed.projects)) return false;
        setDataState(parsed);
        return true;
      } catch {
        return false;
      }
    },
  };

  return <PortfolioContext.Provider value={ctx}>{children}</PortfolioContext.Provider>;
}

export function usePortfolio() {
  const c = useContext(PortfolioContext);
  if (!c) throw new Error("usePortfolio must be used within PortfolioProvider");
  return c;
}