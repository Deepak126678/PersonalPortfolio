"use client";

import { motion } from "framer-motion";
import { Briefcase, CheckCircle2 } from "lucide-react";
import { PORTFOLIO } from "@/data/portfolio";

export function ExperienceSection() {
  return (
    <section id="experience" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <div className="mb-10 flex flex-col gap-2">
        <span className="font-mono text-xs uppercase tracking-widest text-cyan-400">
          01 / Experience
        </span>
        <h2 className="text-2xl font-semibold tracking-tight text-white sm:text-3xl">
          2 Years Shipping Enterprise AI &amp; Salesforce Systems
        </h2>
        <p className="max-w-2xl text-sm text-zinc-400 sm:text-base">
          {PORTFOLIO.about}
        </p>
      </div>

      <div className="relative space-y-6 border-l border-white/10 pl-6 sm:pl-8">
        {PORTFOLIO.experiences.map((exp, idx) => (
          <motion.article
            key={`${exp.role}-${exp.period}`}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.4, delay: idx * 0.1 }}
            className="relative rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition hover:border-white/20"
          >
            {/* Timeline dot */}
            <span className="absolute -left-[31px] top-7 flex h-3.5 w-3.5 items-center justify-center rounded-full border border-cyan-400 bg-[#06070a] sm:-left-[39px]">
              <span className="h-1.5 w-1.5 rounded-full bg-cyan-400" />
            </span>

            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="flex items-center gap-2">
                  <Briefcase className="h-4 w-4 text-cyan-400" />
                  <h3 className="text-lg font-semibold text-white">{exp.role}</h3>
                </div>
                <p className="mt-0.5 text-sm font-medium text-cyan-200/90">
                  {exp.company} · <span className="text-zinc-400">{exp.location}</span>
                </p>
              </div>

              <div className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-xs text-zinc-300">
                {exp.period} ({exp.duration})
              </div>
            </div>

            <p className="mt-3 text-sm leading-relaxed text-zinc-400">{exp.summary}</p>

            <ul className="mt-4 space-y-2.5">
              {exp.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-zinc-300">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-5 flex flex-wrap gap-2">
              {exp.stack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-md border border-white/10 bg-[#0b0d14] px-2.5 py-1 font-mono text-[11px] text-zinc-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
