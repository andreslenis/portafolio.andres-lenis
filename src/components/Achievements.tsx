"use client";
import { useEffect, useState } from "react";

export default function Achievements() {
  const [count, setCount] = useState(0);
  const [toast, setToast] = useState<string | null>(null);
  useEffect(() => {
    const show = (msg: string) => { setToast(msg); setTimeout(() => setToast(null), 2500); };
    const t1 = setTimeout(() => { setCount(1); show("Primer Contacto"); }, 2000);
    return () => clearTimeout(t1);
  }, []);
  return (
    <>
      <div className="fixed bottom-4 left-4 z-40 px-3 py-1.5 rounded-full bg-[#111827] neon-border text-xs">🏆 Logros: {count}/5</div>
      {toast && <div className="toast fixed top-20 right-4 z-50 px-4 py-2 rounded bg-[#1E293B] border border-[#38BDF8] text-sm">{toast}</div>}
    </>
  );
}