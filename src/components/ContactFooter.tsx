"use client";

import { useState } from "react";
import { Check, Copy, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import { PORTFOLIO } from "@/data/portfolio";

export function ContactFooter() {
  const [copied, setCopied] = useState(false);

  const copyEmail = () => {
    navigator.clipboard.writeText(PORTFOLIO.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <footer id="contact" className="border-t border-white/10 bg-[#080a0f]">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="flex flex-col justify-between gap-8 rounded-2xl border border-white/10 bg-gradient-to-br from-cyan-500/10 via-[#0b0d14] to-indigo-500/10 p-8 sm:flex-row sm:items-center">
          <div className="space-y-2">
            <span className="font-mono text-xs uppercase tracking-widest text-cyan-400">
              04 / Get in Touch
            </span>
            <h2 className="text-2xl font-semibold text-white">
              Let&apos;s build production AI &amp; backend systems.
            </h2>
            <p className="max-w-xl text-sm text-zinc-400">
              Open to connecting with engineering leaders, recruiters, and fellow AI builders on LinkedIn or via email.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2.5 sm:flex sm:flex-wrap sm:items-center sm:gap-3">
            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-zinc-950 transition hover:bg-zinc-200"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-emerald-600" />
                  <span>Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" />
                  <span>Copy Email</span>
                </>
              )}
            </button>

            <a
              href={`mailto:${PORTFOLIO.email}`}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-zinc-200 transition hover:border-white/30"
            >
              <Mail className="h-4 w-4 text-cyan-300" />
              <span>Email</span>
            </a>

            <a
              href={PORTFOLIO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-zinc-200 transition hover:border-white/30"
            >
              <LinkedinIcon className="h-4 w-4 text-sky-400" />
              <span>LinkedIn</span>
            </a>

            <a
              href={PORTFOLIO.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-zinc-200 transition hover:border-white/30"
            >
              <GithubIcon className="h-4 w-4" />
              <span>GitHub</span>
            </a>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-2 text-xs text-zinc-500 sm:flex-row">
          <p>© 2026 {PORTFOLIO.name}. Built with Next.js &amp; Tailwind CSS.</p>
          <p className="font-mono">Press Ctrl+K / ⌘K to open command palette</p>
        </div>
      </div>
    </footer>
  );
}
