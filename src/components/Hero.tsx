"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowDownRight, Bot, MapPin, Sparkles } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";
import { PORTFOLIO } from "@/data/portfolio";
import { NeuralGrid } from "./NeuralGrid";
import { AiTraceWidget } from "./AiTraceWidget";

interface HeroProps {
  onOpenAi: () => void;
}

export function Hero({ onOpenAi }: HeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-white/10 bg-grid-pattern">
      <NeuralGrid />

      {/* Subtle atmospheric radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-gradient-to-tr from-cyan-500/15 via-indigo-500/10 to-transparent blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-[1.35fr_0.65fr]">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-6"
          >
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-emerald-400/25 bg-emerald-500/10 px-3.5 py-1 text-xs font-medium text-emerald-300">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
              <span>{PORTFOLIO.role} @ {PORTFOLIO.company}</span>
              <span className="text-emerald-500/60">·</span>
              <span className="inline-flex items-center gap-1 text-zinc-300">
                <MapPin className="h-3 w-3 text-emerald-300" />
                Gurugram, India
              </span>
            </div>

            <div className="space-y-4">
              <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1]">
                {PORTFOLIO.name}
              </h1>
              <p className="max-w-2xl text-lg font-medium leading-relaxed text-cyan-200/90 sm:text-xl">
                {PORTFOLIO.headline}
              </p>
              <p className="max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-base">
                {PORTFOLIO.subheadline}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-zinc-950 transition hover:bg-zinc-200"
              >
                <span>View AI Systems</span>
                <ArrowDownRight className="h-4 w-4" />
              </a>

              <button
                type="button"
                onClick={onOpenAi}
                className="inline-flex items-center gap-2 rounded-xl border border-cyan-400/35 bg-cyan-500/10 px-5 py-2.5 text-sm font-medium text-cyan-200 transition hover:border-cyan-400/60 hover:bg-cyan-500/20"
              >
                <Bot className="h-4 w-4 text-cyan-300" />
                <span>Ask My AI Assistant</span>
              </button>

              <a
                href={PORTFOLIO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-zinc-200 transition hover:border-white/25 hover:bg-white/[0.08]"
              >
                <LinkedinIcon className="h-4 w-4 text-sky-400" />
                <span>LinkedIn</span>
              </a>

              <a
                href={PORTFOLIO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-zinc-200 transition hover:border-white/25 hover:bg-white/[0.08]"
              >
                <GithubIcon className="h-4 w-4 text-zinc-300" />
                <span>GitHub</span>
              </a>
            </div>
          </motion.div>

          {/* Right column: Studio portrait with AI telemetry frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="mx-auto w-full max-w-[300px] lg:ml-auto"
          >
            <div className="relative rounded-2xl border border-white/15 bg-gradient-to-b from-white/[0.06] to-white/[0.01] p-3 shadow-2xl shadow-cyan-950/30">
              <div className="relative aspect-square overflow-hidden rounded-xl border border-white/10 bg-black">
                <Image
                  src={PORTFOLIO.avatar}
                  alt={PORTFOLIO.name}
                  fill
                  priority
                  sizes="300px"
                  className="object-cover object-top"
                />
              </div>

              <div className="mt-3 flex items-center justify-between rounded-lg border border-white/10 bg-[#0b0d14] px-3 py-2 font-mono text-[11px] text-zinc-300">
                <span className="inline-flex items-center gap-1.5 text-cyan-300">
                  <Sparkles className="h-3.5 w-3.5" />
                  agentforce · claude
                </span>
                <span className="text-zinc-500">v2.0</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Metrics Strip */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-14 grid grid-cols-2 gap-3 sm:grid-cols-4"
        >
          {PORTFOLIO.stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-white/10 bg-white/[0.02] p-4 backdrop-blur-sm"
            >
              <p className="font-mono text-xs uppercase tracking-wider text-zinc-500">
                {stat.label}
              </p>
              <p className="mt-1 text-2xl font-semibold text-white">{stat.value}</p>
              <p className="mt-0.5 text-xs text-zinc-400">{stat.detail}</p>
            </div>
          ))}
        </motion.div>

        {/* Live AI System Trace */}
        <AiTraceWidget />
      </div>
    </section>
  );
}
