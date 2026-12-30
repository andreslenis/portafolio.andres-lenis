"use client";
import { useState } from "react";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Projects from "@/components/Projects";
import SkillTree from "@/components/SkillTree";
import Achievements from "@/components/Achievements";
import AIAssistant from "@/components/AIAssistant";
import CVModal from "@/components/CVModal";
import Admin from "@/components/Admin";
import BackgroundFX from "@/components/BackgroundFX";

export default function Home() {
  const [cvOpen, setCvOpen] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);
  return (
    <>
      <BackgroundFX />
      <div className="relative z-10">
        <Header onCV={() => setCvOpen(true)} onAdmin={() => setAdminOpen(true)} />
        <main className="pt-16">
          <Hero onCV={() => setCvOpen(true)} />
          <Projects />
          <SkillTree />
          <section id="experiencia" className="max-w-6xl mx-auto px-4 py-20">
            <h2 className="text-3xl font-bold mb-8 text-[#38BDF8]">Experiencia</h2>
          </section>
        </main>
        <Achievements />
        <AIAssistant />
        <CVModal open={cvOpen} onClose={() => setCvOpen(false)} />
        <Admin open={adminOpen} onClose={() => setAdminOpen(false)} />
      </div>
    </>
  );
}