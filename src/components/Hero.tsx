"use client";
import { useEffect } from "react";
import { usePortfolio } from "@/lib/store/PortfolioContext";
import { useAchievements } from "@/lib/hooks/useAchievements";
import { motion } from "framer-motion";

export default function Hero({ onCV }: { onCV: () => void }) {
  const { data } = usePortfolio();
  const { unlock } = useAchievements();
  useEffect(() => { unlock("primer-contacto"); }, [unlock]);
  const h = data.hero;
  return (
    <section id="inicio" className="min-h-screen flex items-center justify-center px-4 pt-20">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} className="max-w-3xl text-center">
        <span className="inline-block px-3 py-1 rounded-full text-xs border border-[rgba(56,189,248,0.4)] text-[#38BDF8] mb-6">{h.badge}</span>
        <h1 className="text-4xl md:text-6xl font-bold mb-4">{h.name}</h1>
        <p className="text-xl md:text-2xl text-[#38BDF8] mb-3">{h.headline}</p>
        <p className="text-sm text-slate-400 mb-2">{h.subtitle}</p>
        <p className="text-slate-300 mb-8">{h.description}</p>
        <div className="flex gap-3 justify-center flex-wrap">
          <a href={`mailto:${data.contact.email}`} className="px-6 py-3 rounded bg-[#38BDF8] text-[#0B0F19] font-semibold">{h.ctaPrimary}</a>
          <button onClick={onCV} className="px-6 py-3 rounded border border-[rgba(56,189,248,0.4)] hover:bg-[#1E293B]">{h.ctaSecondary}</button>
        </div>
      </motion.div>
    </section>
  );
}