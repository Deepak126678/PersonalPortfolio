"use client";

import { useState } from "react";
import { Bot, Command, Menu, Terminal, X } from "lucide-react";

interface NavbarProps {
  onOpenAi: () => void;
  onOpenCmd: () => void;
}

const LINKS = [
  { label: "Experience", href: "#experience" },
  { label: "Systems", href: "#projects" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export function Navbar({ onOpenAi, onOpenCmd }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#06070a]/85 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        <a
          href="#"
          className="group flex items-center gap-2 text-sm font-semibold tracking-tight text-zinc-100"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-cyan-400/30 bg-cyan-500/10 text-cyan-300 transition group-hover:border-cyan-400/60">
            <Terminal className="h-4 w-4" />
          </span>
          <span className="font-mono">
            deepak<span className="text-cyan-400">.ai</span>
          </span>
        </a>

        <nav className="hidden items-center gap-7 md:flex">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-zinc-400 transition hover:text-zinc-100"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenCmd}
            className="hidden items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1.5 font-mono text-xs text-zinc-400 transition hover:border-white/20 hover:text-zinc-200 sm:inline-flex"
            title="Open Command Palette (Ctrl+K)"
          >
            <Command className="h-3.5 w-3.5" />
            <span>Ctrl K</span>
          </button>

          <button
            type="button"
            onClick={onOpenAi}
            className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-400/30 bg-cyan-500/15 px-3 py-1.5 text-xs font-medium text-cyan-200 transition hover:border-cyan-400/60 hover:bg-cyan-500/25"
          >
            <Bot className="h-3.5 w-3.5 text-cyan-300" />
            <span>Ask AI</span>
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-zinc-300 transition hover:border-white/25 md:hidden"
            aria-label="Toggle navigation menu"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {menuOpen && (
        <nav className="grid grid-cols-2 gap-2 border-t border-white/10 bg-[#080a0f] px-4 py-3 md:hidden">
          {LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-center text-xs font-medium text-zinc-200 transition hover:border-cyan-400/40"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}
