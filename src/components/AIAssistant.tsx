"use client";
import { useState } from "react";

const QA = [
  { q: "¿Cómo aplicas IA en tus proyectos?", a: "Integro Gemini API y LLMs/RAG en productos como Romany Melan y ScoutBase AI para contenido, búsqueda semántica y automatización." },
  { q: "¿Por qué contratarte como PO?", a: "Unifico negocio, ingeniería y analítica con +7 años; entrego roadmaps claros y criterios BDD/Gherkin." },
  { q: "Stack técnico principal", a: "Next.js, Supabase, Vercel, SQL, Power BI, Python, Gemini API, pgvector." },
  { q: "Resumen en 10 segundos", a: "PO + Full-Stack + IA. Transformo ideas complejas en productos digitales escalables." },
];

export default function AIAssistant() {
  const [open, setOpen] = useState(false);
  const [answer, setAnswer] = useState("");
  const [typing, setTyping] = useState(false);
  const ask = (a: string) => {
    setAnswer("");
    setTyping(true);
    let i = 0;
    const t = setInterval(() => {
      i++;
      setAnswer(a.slice(0, i));
      if (i >= a.length) { clearInterval(t); setTyping(false); }
    }, 18);
  };
  return (
    <>
      <button onClick={() => setOpen(!open)} className="fixed bottom-4 right-4 z-40 px-4 py-2 rounded-full bg-[#38BDF8] text-[#0B0F19] font-semibold shadow-lg">⚡ Consultar IA</button>
      {open && (
        <div className="fixed bottom-16 right-4 z-40 w-80 bg-[#111827] neon-border rounded-lg p-4">
          <div className="flex flex-col gap-2 mb-3">
            {QA.map((x) => (
              <button key={x.q} onClick={() => ask(x.a)} className="text-left text-xs px-3 py-2 rounded bg-[#1E293B] hover:bg-[#38BDF8] hover:text-[#0B0F19] transition">{x.q}</button>
            ))}
          </div>
          <div className="text-sm text-slate-200 min-h-[3rem]">{answer}<span className="typewriter-cursor" /></div>
        </div>
      )}
    </>
  );
}