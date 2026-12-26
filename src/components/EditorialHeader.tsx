"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { AiAssistantModal } from "./AiAssistantModal";
import { CommandPalette } from "./CommandPalette";
import { profile } from "@/data/editorial";

const links = [
  { label: "Work", href: "/#projects" },
  { label: "Lab", href: "/lab" },
  { label: "Notes", href: "/#notes" },
  { label: "About", href: "/#about" },
];

export function EditorialHeader() {
  const [aiOpen, setAiOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setAiOpen(false);
        setCommandOpen((previous) => !previous);
      } else if (event.key === "Escape") {
        setAiOpen(false);
        setCommandOpen(false);
        setMobileOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <>
      <header className="site-header page-width">
        <Link className="wordmark" href="/" aria-label="Deepak Thakur home">{profile.displayName}</Link>
        <nav aria-label="Main navigation" className={"site-nav" + (mobileOpen ? " nav-open" : "")}>
          {links.map((link) => <Link key={link.href} href={link.href} onClick={() => setMobileOpen(false)}>{link.label}</Link>)}
        </nav>
        <div className="header-actions">
          <button className="assistant-trigger command-trigger" type="button" aria-label="Open quick navigation (Ctrl or Cmd K)" title="Quick navigation: Ctrl or Cmd K" onClick={() => setCommandOpen(true)}>⌘ K</button>
          <button className="assistant-trigger" type="button" onClick={() => setAiOpen(true)}>Ask AI</button>
          <Link className="contact-link" href="/#contact" onClick={() => setMobileOpen(false)}>Get in touch <ArrowUpRight size={16} aria-hidden="true"/></Link>
          <button className="menu-trigger" aria-label={mobileOpen ? "Close navigation" : "Open navigation"} aria-expanded={mobileOpen} type="button" onClick={() => setMobileOpen(!mobileOpen)}>{mobileOpen ? <X size={23}/> : <Menu size={23}/>}</button>
        </div>
      </header>
      <AiAssistantModal open={aiOpen} onClose={() => setAiOpen(false)}/>
      <CommandPalette open={commandOpen} onClose={() => setCommandOpen(false)} onOpenAi={() => setAiOpen(true)}/>
    </>
  );
}
