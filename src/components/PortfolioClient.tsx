"use client";

import { useEffect, useState } from "react";
import { Navbar } from "./Navbar";
import { Hero } from "./Hero";
import { ExperienceSection } from "./ExperienceSection";
import { ProjectsSection } from "./ProjectsSection";
import { SkillsAndCreds } from "./SkillsAndCreds";
import { ContactFooter } from "./ContactFooter";
import { AiAssistantModal } from "./AiAssistantModal";
import { CommandPalette } from "./CommandPalette";

export function PortfolioClient() {
  const [aiOpen, setAiOpen] = useState(false);
  const [cmdOpen, setCmdOpen] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCmdOpen((prev) => !prev);
      } else if (e.key === "Escape") {
        setCmdOpen(false);
        setAiOpen(false);
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <div className="min-h-screen bg-[#06070a] text-zinc-100 selection:bg-cyan-500/30 selection:text-cyan-100">
      <Navbar
        onOpenAi={() => setAiOpen(true)}
        onOpenCmd={() => setCmdOpen(true)}
      />
      <main>
        <Hero onOpenAi={() => setAiOpen(true)} />
        <ExperienceSection />
        <ProjectsSection />
        <SkillsAndCreds />
      </main>
      <ContactFooter />

      <AiAssistantModal open={aiOpen} onClose={() => setAiOpen(false)} />
      <CommandPalette
        open={cmdOpen}
        onClose={() => setCmdOpen(false)}
        onOpenAi={() => setAiOpen(true)}
      />
    </div>
  );
}
