"use client";
import { useState } from "react";
import { usePortfolio } from "@/lib/store/PortfolioContext";
import type { Project, SkillNode } from "@/lib/types";

export default function Admin({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { data, updateHero, updateContact, setProjects, setSkills, setPin, reset, exportJson, importJson } = usePortfolio();
  const [pin, setPinInput] = useState("");
  const [authed, setAuthed] = useState(false);
  const [tab, setTab] = useState<"hero" | "projects" | "skills" | "contacto" | "data">("hero");

  if (!open) return null;
  if (!authed) {
    return (
      <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4" onClick={onClose}>
        <div className="bg-[#0B0F19] neon-border rounded-lg p-6 w-80" onClick={(e) => e.stopPropagation()}>
          <h3 className="text-[#38BDF8] font-bold mb-3">Gestor — PIN</h3>
          <input value={pin} onChange={(e) => setPinInput(e.target.value)} type="password" className="w-full px-3 py-2 rounded bg-[#1E293B] mb-3" />
          <button onClick={() => { if (pin === data.adminPin) setAuthed(true); }} className="px-4 py-2 rounded bg-[#38BDF8] text-[#0B0F19] font-semibold">Entrar</button>
          <button onClick={onClose} className="ml-2 px-4 py-2 rounded border border-slate-600">Cerrar</button>
        </div>
      </div>
    );
  }

  const addProject = () => setProjects([...data.projects, { id: `p${Date.now()}`, title: "Nuevo", role: "Rol", impact: "Impacto", progress: 50, challenge: "Reto", stack: [], reward: "Recompensa" }]);
  const delProject = (id: string) => setProjects(data.projects.filter((p) => p.id !== id));
  const updProject = (p: Project) => setProjects(data.projects.map((x) => (x.id === p.id ? p : x)));

  const addSkill = () => setSkills([...data.skills, { id: `s${Date.now()}`, branch: "producto", name: "Nueva", level: 50, realCase: "Caso" }]);
  const delSkill = (id: string) => setSkills(data.skills.filter((s) => s.id !== id));
  const updSkill = (s: SkillNode) => setSkills(data.skills.map((x) => (x.id === s.id ? s : x)));

  return (
    <div className="fixed inset-0 z-50 bg-black/80 flex items-center justify-center p-4" onClick={onClose}>
      <div className="bg-[#0B0F19] neon-border rounded-lg max-w-3xl w-full p-6 max-h-[90vh] overflow-auto" onClick={(e) => e.stopPropagation()}>
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-[#38BDF8] font-bold">Gestor</h3>
          <button onClick={onClose} className="text-slate-400">✕</button>
        </div>
        <div className="flex gap-2 mb-4 flex-wrap">
          {(["hero", "projects", "skills", "contacto", "data"] as const).map((t) => (
            <button key={t} onClick={() => setTab(t)} className={`px-3 py-1 rounded text-sm ${tab === t ? "bg-[#38BDF8] text-[#0B0F19]" : "bg-[#1E293B]"}`}>{t}</button>
          ))}
        </div>

        {tab === "hero" && (
          <div className="space-y-2">
            <input className="w-full px-3 py-2 rounded bg-[#1E293B]" value={data.hero.name} onChange={(e) => updateHero({ ...data.hero, name: e.target.value })} placeholder="Nombre" />
            <input className="w-full px-3 py-2 rounded bg-[#1E293B]" value={data.hero.headline} onChange={(e) => updateHero({ ...data.hero, headline: e.target.value })} placeholder="Titular" />
            <textarea className="w-full px-3 py-2 rounded bg-[#1E293B]" value={data.hero.description} onChange={(e) => updateHero({ ...data.hero, description: e.target.value })} placeholder="Descripción" />
            <input className="w-full px-3 py-2 rounded bg-[#1E293B]" value={data.contact.email} onChange={(e) => updateContact({ ...data.contact, email: e.target.value })} placeholder="Email" />
            <input className="w-full px-3 py-2 rounded bg-[#1E293B]" value={data.contact.cvUrl} onChange={(e) => updateContact({ ...data.contact, cvUrl: e.target.value })} placeholder="CV URL" />
            <input className="w-full px-3 py-2 rounded bg-[#1E293B]" value={data.contact.executiveSummary} onChange={(e) => updateContact({ ...data.contact, executiveSummary: e.target.value })} placeholder="Resumen ejecutivo" />
            <input className="w-full px-3 py-2 rounded bg-[#1E293B]" value={data.adminPin} onChange={(e) => setPin(e.target.value)} placeholder="PIN" />
          </div>
        )}

        {tab === "projects" && (
          <div className="space-y-3">
            <button onClick={addProject} className="px-3 py-1 rounded bg-[#38BDF8] text-[#0B0F19] text-sm">+ Proyecto</button>
            {data.projects.map((p) => (
              <div key={p.id} className="p-3 rounded bg-[#1E293B] space-y-2">
                <input className="w-full px-2 py-1 rounded bg-[#0B0F19]" value={p.title} onChange={(e) => updProject({ ...p, title: e.target.value })} />
                <input className="w-full px-2 py-1 rounded bg-[#0B0F19]" value={p.impact} onChange={(e) => updProject({ ...p, impact: e.target.value })} />
                <input className="w-full px-2 py-1 rounded bg-[#0B0F19]" value={p.challenge} onChange={(e) => updProject({ ...p, challenge: e.target.value })} />
                <input className="w-full px-2 py-1 rounded bg-[#0B0F19]" value={p.stack.join(", ")} onChange={(e) => updProject({ ...p, stack: e.target.value.split(",").map((s) => s.trim()).filter(Boolean) })} />
                <button onClick={() => delProject(p.id)} className="text-xs text-red-400">Eliminar</button>
              </div>
            ))}
          </div>
        )}

        {tab === "skills" && (
          <div className="space-y-3">
            <button onClick={addSkill} className="px-3 py-1 rounded bg-[#38BDF8] text-[#0B0F19] text-sm">+ Skill</button>
            {data.skills.map((s) => (
              <div key={s.id} className="p-3 rounded bg-[#1E293B] space-y-2">
                <input className="w-full px-2 py-1 rounded bg-[#0B0F19]" value={s.name} onChange={(e) => updSkill({ ...s, name: e.target.value })} />
                <input className="w-full px-2 py-1 rounded bg-[#0B0F19]" type="number" value={s.level} onChange={(e) => updSkill({ ...s, level: Number(e.target.value) })} />
                <input className="w-full px-2 py-1 rounded bg-[#0B0F19]" value={s.realCase} onChange={(e) => updSkill({ ...s, realCase: e.target.value })} />
                <button onClick={() => delSkill(s.id)} className="text-xs text-red-400">Eliminar</button>
              </div>
            ))}
          </div>
        )}

        {tab === "contacto" && (
          <div className="space-y-2">
            {(["email","phone","whatsapp","whatsappMessage","linkedin","github","location","cvUrl","ctaTitle","ctaSubtitle","ctaButton","availability","executiveSummary"] as const).map((k) => (
              <input key={k} className="w-full px-3 py-2 rounded bg-[#1E293B]" value={(data.contact as any)[k]} onChange={(e) => updateContact({ ...data.contact, [k]: e.target.value })} placeholder={k} />
            ))}
            <div className="flex gap-2 flex-wrap mt-2">
              <a href={`mailto:${data.contact.email}`} target="_blank" rel="noreferrer" className="px-3 py-1 rounded bg-[#38BDF8] text-[#0B0F19] text-sm">Probar Email</a>
              <a href={data.contact.whatsapp} target="_blank" rel="noreferrer" className="px-3 py-1 rounded bg-[#38BDF8] text-[#0B0F19] text-sm">Probar WhatsApp</a>
              <a href={data.contact.linkedin} target="_blank" rel="noreferrer" className="px-3 py-1 rounded bg-[#38BDF8] text-[#0B0F19] text-sm">Probar LinkedIn</a>
              <a href={data.contact.github} target="_blank" rel="noreferrer" className="px-3 py-1 rounded bg-[#38BDF8] text-[#0B0F19] text-sm">Probar GitHub</a>
              <a href={data.contact.cvUrl} target="_blank" rel="noreferrer" className="px-3 py-1 rounded bg-[#38BDF8] text-[#0B0F19] text-sm">Probar CV</a>
            </div>
          </div>
        )}

        {tab === "data" && (
          <div className="space-y-3">
            <button onClick={() => { const b = new Blob([exportJson()], { type: "application/json" }); const u = URL.createObjectURL(b); const a = document.createElement("a"); a.href = u; a.download = "portfolio.json"; a.click(); }} className="px-3 py-1 rounded bg-[#38BDF8] text-[#0B0F19] text-sm">Exportar JSON</button>
            <label className="px-3 py-1 rounded bg-[#1E293B] text-sm cursor-pointer">
              Importar JSON
              <input type="file" accept="application/json" className="hidden" onChange={(e) => { const f = e.target.files?.[0]; if (!f) return; const r = new FileReader(); r.onload = () => importJson(String(r.result)); r.readAsText(f); }} />
            </label>
            <button onClick={reset} className="px-3 py-1 rounded bg-red-600 text-white text-sm">Restablecer defaults</button>
          </div>
        )}
      </div>
    </div>
  );
}