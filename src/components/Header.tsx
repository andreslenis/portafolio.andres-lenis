"use client";
import { useState } from "react";
import { usePortfolio } from "@/lib/store/PortfolioContext";
import { Menu, X } from "lucide-react";

export default function Header({ onCV, onAdmin }: { onCV: () => void; onAdmin: () => void }) {
  const [open, setOpen] = useState(false);
  const links = ["Inicio", "Proyectos", "Habilidades", "Experiencia"];
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#0B0F19]/70 backdrop-blur-md border-b border-[rgba(56,189,248,0.15)]">
      <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
        <span className="font-bold text-[#38BDF8] tracking-wider">AFL</span>
        <nav className="hidden md:flex gap-6 text-sm">
          {links.map((l) => (
            <a key={l} href={`#${l.toLowerCase()}`} className="hover:text-[#38BDF8] transition">{l}</a>
          ))}
        </nav>
        <div className="flex gap-2">
          <button onClick={onCV} className="px-3 py-1.5 text-sm rounded bg-[#38BDF8] text-[#0B0F19] font-semibold">Modo CV</button>
          <button onClick={onAdmin} className="px-3 py-1.5 text-sm rounded border border-[rgba(56,189,248,0.3)] hover:bg-[#1E293B]">Gestor</button>
          <button className="md:hidden" onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
        </div>
      </div>
      {open && (
        <div className="md:hidden px-4 pb-4 flex flex-col gap-2">
          {links.map((l) => (
            <a key={l} href={`#${l.toLowerCase()}`} onClick={() => setOpen(false)} className="py-1">{l}</a>
          ))}
        </div>
      )}
    </header>
  );
}