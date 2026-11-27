"use client";

import { motion } from "framer-motion";
import { Award, GraduationCap, Sparkles } from "lucide-react";
import { PORTFOLIO } from "@/data/portfolio";

export function SkillsAndCreds() {
  return (
    <section id="skills" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      {/* Skills Matrix */}
      <div className="mb-10">
        <span className="font-mono text-xs uppercase tracking-widest text-cyan-400">
          03 / Technical Stack
        </span>
        <h2 className="mt-1 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
          Skills, Certifications &amp; Education
        </h2>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        {PORTFOLIO.skillGroups.map((group, idx) => (
          <motion.div
            key={group.title}
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ duration: 0.35, delay: idx * 0.05 }}
            className="rounded-2xl border border-white/10 bg-white/[0.02] p-6"
          >
            <div className="flex items-center gap-2">
              <Sparkles className="h-4 w-4 text-cyan-400" />
              <h3 className="text-base font-semibold text-white">{group.title}</h3>
            </div>
            <p className="mt-1 text-xs text-zinc-500">{group.subtitle}</p>

            <div className="mt-4 flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-lg border border-white/10 bg-[#0b0d14] px-3 py-1.5 text-xs font-medium text-zinc-200 transition hover:border-cyan-400/40 hover:text-cyan-200"
                >
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>

      {/* Certifications & Education */}
      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        {/* Certifications */}
        <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
          <div className="mb-5 flex items-center gap-2">
            <Award className="h-5 w-5 text-amber-400" />
            <h3 className="text-lg font-semibold text-white">Certifications</h3>
          </div>

          <div className="space-y-3">
            {PORTFOLIO.certifications.map((cert) => (
              <div
                key={cert.title}
                className="flex items-center justify-between gap-3 rounded-xl border border-white/10 bg-[#0b0d14] px-4 py-3"
              >
                <div>
                  <p className="text-sm font-medium text-zinc-100">{cert.title}</p>
                  <p className="text-xs text-zinc-500">{cert.issuer}</p>
                </div>
                <span className="shrink-0 rounded-md border border-amber-400/25 bg-amber-500/10 px-2.5 py-0.5 font-mono text-[11px] text-amber-300">
                  {cert.tag}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Education */}
        <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6">
          <div className="mb-5 flex items-center gap-2">
            <GraduationCap className="h-5 w-5 text-cyan-400" />
            <h3 className="text-lg font-semibold text-white">Education</h3>
          </div>

          <div className="space-y-4">
            {PORTFOLIO.education.map((edu) => (
              <div
                key={edu.degree}
                className="rounded-xl border border-white/10 bg-[#0b0d14] p-4"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h4 className="text-sm font-semibold text-white">{edu.degree}</h4>
                  <span className="font-mono text-[11px] text-cyan-300">{edu.period}</span>
                </div>
                <p className="mt-1 text-xs font-medium text-zinc-300">
                  {edu.institution}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-zinc-500">
                  {edu.focus}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
