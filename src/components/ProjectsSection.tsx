"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, CheckCircle2, Cpu, ExternalLink, Layers, Maximize2, X } from "lucide-react";
import { PORTFOLIO, ProjectItem } from "@/data/portfolio";

type Filter = "All" | "Production AI" | "Open Source";

export function ProjectsSection() {
  const [filter, setFilter] = useState<Filter>("All");
  const [selected, setSelected] = useState<ProjectItem | null>(null);

  const filtered = PORTFOLIO.projects.filter((p) =>
    filter === "All" ? true : p.category === filter
  );

  return (
    <section
      id="projects"
      className="border-t border-white/10 bg-[#080a0f] py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono text-xs uppercase tracking-widest text-cyan-400">
              02 / Case Studies &amp; Systems
            </span>
            <h2 className="mt-1 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
              Production AI &amp; Open-Source Architecture
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-zinc-400">
              Real-world client deployments and open-source engineering repositories—click any card for an architecture deep-dive.
            </p>
          </div>

          <div className="inline-flex rounded-xl border border-white/10 bg-white/[0.03] p-1">
            {(["All", "Production AI", "Open Source"] as Filter[]).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setFilter(tab)}
                className={`rounded-lg px-3.5 py-1.5 text-xs font-medium transition ${
                  filter === tab
                    ? "border border-cyan-400/30 bg-cyan-500/20 text-cyan-200"
                    : "text-zinc-400 hover:text-zinc-200"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {filtered.map((project, idx) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={idx}
              onInspect={() => setSelected(project)}
            />
          ))}
        </div>
      </div>

      {selected && (
        <ProjectDeepDiveModal
          project={selected}
          onClose={() => setSelected(null)}
        />
      )}
    </section>
  );
}

function ProjectCard({
  project,
  index,
  onInspect,
}: {
  project: ProjectItem;
  index: number;
  onInspect: () => void;
}) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.35, delay: index * 0.05 }}
      onClick={onInspect}
      className="group flex cursor-pointer flex-col justify-between rounded-2xl border border-white/10 bg-[#0b0d14] p-4 transition hover:border-cyan-400/40 hover:bg-[#0e111a] sm:p-6"
    >
      <div>
        <div className="flex items-start justify-between gap-3">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/25 bg-cyan-500/10 px-3 py-0.5 font-mono text-[11px] text-cyan-300">
            <Cpu className="h-3 w-3" />
            {project.badge}
          </span>

          <div className="flex items-center gap-2">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="inline-flex items-center gap-1 text-xs font-medium text-zinc-400 transition hover:text-white"
              >
                <span>GitHub</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            )}
            <span className="inline-flex items-center gap-1 rounded-md border border-white/10 bg-white/[0.03] px-2 py-0.5 font-mono text-[10px] text-zinc-400 transition group-hover:border-cyan-400/30 group-hover:text-cyan-300">
              <Maximize2 className="h-2.5 w-2.5" />
              <span>Deep-Dive</span>
            </span>
          </div>
        </div>

        <h3 className="mt-4 text-xl font-semibold text-white">{project.title}</h3>
        <p className="mt-1.5 text-sm leading-relaxed text-zinc-400">
          {project.tagline}
        </p>

        {/* Architecture Flow Diagram */}
        <div className="mt-5 rounded-xl border border-white/10 bg-[#06070a] p-3.5">
          <div className="mb-2 flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-zinc-500">
            <span className="flex items-center gap-1.5">
              <Layers className="h-3 w-3 text-indigo-400" />
              <span>System Architecture Flow</span>
            </span>
            <span className="inline-flex items-center gap-1 text-emerald-400/90">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
              <span>pipeline</span>
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            {project.architecture.map((node, i) => (
              <div key={node} className="flex items-center gap-1.5">
                <span className="rounded-md border border-indigo-400/25 bg-indigo-500/10 px-2 py-1 font-mono text-[11px] text-indigo-200">
                  {node}
                </span>
                {i < project.architecture.length - 1 && (
                  <ArrowRight className="h-3 w-3 text-zinc-600" />
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="mt-4 space-y-2 text-xs leading-relaxed text-zinc-400">
          <p>
            <span className="font-semibold text-zinc-200">Problem: </span>
            {project.problem}
          </p>
          <p>
            <span className="font-semibold text-emerald-300">Impact: </span>
            {project.impact}
          </p>
        </div>
      </div>

      <div className="mt-5 border-t border-white/10 pt-4">
        {project.metrics && (
          <div className="mb-3 flex flex-wrap gap-1.5">
            {project.metrics.map((m) => (
              <span
                key={m}
                className="rounded-md border border-emerald-400/25 bg-emerald-500/10 px-2 py-0.5 font-mono text-[11px] text-emerald-300"
              >
                {m}
              </span>
            ))}
          </div>
        )}

        <div className="flex flex-wrap gap-1.5">
          {project.stack.map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-white/10 bg-white/[0.03] px-2 py-0.5 font-mono text-[11px] text-zinc-400"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </motion.article>
  );
}

function ProjectDeepDiveModal({
  project,
  onClose,
}: {
  project: ProjectItem;
  onClose: () => void;
}) {
  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-0 backdrop-blur-sm sm:items-center sm:p-4"
      onClick={onClose}
    >
      <div
        className="max-h-[88dvh] w-full max-w-2xl overflow-y-auto rounded-t-2xl border border-white/15 bg-[#0b0d14] p-5 shadow-2xl sm:rounded-2xl sm:p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/25 bg-cyan-500/10 px-3 py-0.5 font-mono text-[11px] text-cyan-300">
              <Cpu className="h-3 w-3" />
              {project.badge}
            </span>
            <h3 className="mt-3 text-2xl font-semibold text-white">{project.title}</h3>
            {project.deepDive?.scope && (
              <p className="mt-1 font-mono text-xs text-cyan-200/80">
                {project.deepDive.scope}
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-zinc-400 transition hover:bg-white/10 hover:text-white"
            aria-label="Close architecture modal"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <p className="mt-4 text-sm leading-relaxed text-zinc-300">
          {project.tagline}
        </p>

        {/* Architecture Flow */}
        <div className="mt-5 rounded-xl border border-white/10 bg-[#06070a] p-4">
          <div className="mb-2.5 flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-zinc-400">
            <Layers className="h-3.5 w-3.5 text-indigo-400" />
            <span>System Architecture Flow</span>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            {project.architecture.map((node, i) => (
              <div key={node} className="flex items-center gap-2">
                <span className="rounded-lg border border-indigo-400/30 bg-indigo-500/10 px-2.5 py-1.5 font-mono text-xs text-indigo-200">
                  {node}
                </span>
                {i < project.architecture.length - 1 && (
                  <ArrowRight className="h-3.5 w-3.5 text-zinc-500" />
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Engineering Highlights if present */}
        {project.deepDive?.engineeringHighlights && (
          <div className="mt-5">
            <h4 className="font-mono text-xs uppercase tracking-wider text-cyan-400">
              Engineering Breakdown
            </h4>
            <ul className="mt-3 space-y-2.5">
              {project.deepDive.engineeringHighlights.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-zinc-300"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="mt-5 grid gap-3 rounded-xl border border-white/10 bg-white/[0.02] p-4 text-xs leading-relaxed text-zinc-300 sm:grid-cols-2">
          <div>
            <p className="font-semibold text-white">Problem</p>
            <p className="mt-1 text-zinc-400">{project.problem}</p>
          </div>
          <div>
            <p className="font-semibold text-emerald-300">Impact</p>
            <p className="mt-1 text-zinc-400">{project.impact}</p>
          </div>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
          <div className="flex flex-wrap gap-1.5">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-zinc-300"
              >
                {tech}
              </span>
            ))}
          </div>

          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl bg-white px-4 py-2 text-xs font-semibold text-zinc-950 transition hover:bg-zinc-200"
            >
              <span>View on GitHub</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
