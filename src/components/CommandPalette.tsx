"use client";

import { useState } from "react";
import { Bot, Check, Copy, ExternalLink, Search, Terminal, X } from "lucide-react";
import { PORTFOLIO } from "@/data/portfolio";

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onOpenAi: () => void;
}

export function CommandPalette({ open, onClose, onOpenAi }: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [copied, setCopied] = useState(false);

  if (!open) return null;

  const actions = [
    {
      id: "ask-ai",
      label: "Ask Deepak's AI Assistant",
      hint: "Interactive Q&A",
      icon: Bot,
      run: () => {
        onClose();
        onOpenAi();
      },
    },
    {
      id: "copy-email",
      label: `Copy Email (${PORTFOLIO.email})`,
      hint: copied ? "Copied!" : "Clipboard",
      icon: copied ? Check : Copy,
      run: () => {
        navigator.clipboard.writeText(PORTFOLIO.email);
        setCopied(true);
        setTimeout(() => setCopied(false), 1800);
      },
    },
    {
      id: "experience",
      label: "Jump to Experience (Wakencode Technologies)",
      hint: "#experience",
      icon: Terminal,
      run: () => {
        onClose();
        document.getElementById("experience")?.scrollIntoView({ behavior: "smooth" });
      },
    },
    {
      id: "projects",
      label: "Jump to AI Systems & Case Studies",
      hint: "#projects",
      icon: Terminal,
      run: () => {
        onClose();
        document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
      },
    },
    {
      id: "skills",
      label: "Jump to Skills, Certifications & Education",
      hint: "#skills",
      icon: Terminal,
      run: () => {
        onClose();
        document.getElementById("skills")?.scrollIntoView({ behavior: "smooth" });
      },
    },
    {
      id: "linkedin",
      label: "Open LinkedIn Profile",
      hint: "External",
      icon: ExternalLink,
      run: () => {
        window.open(PORTFOLIO.linkedin, "_blank", "noopener,noreferrer");
        onClose();
      },
    },
    {
      id: "github",
      label: "Open GitHub (Deepak126678)",
      hint: "External",
      icon: ExternalLink,
      run: () => {
        window.open(PORTFOLIO.github, "_blank", "noopener,noreferrer");
        onClose();
      },
    },
  ];

  const filtered = actions.filter((a) =>
    a.label.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/65 p-4 pt-24 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg overflow-hidden rounded-2xl border border-white/15 bg-[#0b0d14] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-2.5 border-b border-white/10 px-4 py-3">
          <Search className="h-4 w-4 text-zinc-500" />
          <input
            autoFocus
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type a command or search sections..."
            className="flex-1 bg-transparent text-sm text-white placeholder-zinc-500 outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="rounded-md p-1 text-zinc-400 hover:bg-white/10 hover:text-white"
            aria-label="Close command palette"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="max-h-80 overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <p className="p-4 text-center text-xs text-zinc-500">
              No matching commands.
            </p>
          ) : (
            filtered.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={item.run}
                  className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left text-sm text-zinc-200 transition hover:bg-white/[0.06]"
                >
                  <span className="flex items-center gap-2.5">
                    <Icon className="h-4 w-4 text-cyan-400" />
                    <span>{item.label}</span>
                  </span>
                  <span className="font-mono text-[11px] text-zinc-500">
                    {item.hint}
                  </span>
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
