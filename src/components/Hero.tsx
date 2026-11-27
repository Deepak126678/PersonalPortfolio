"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowDownRight, Bot, MapPin, Sparkles } from "lucide-react";
import { PORTFOLIO } from "@/data/portfolio";
import { NeuralGrid } from "./NeuralGrid";
import { AiTraceWidget } from "./AiTraceWidget";
import { GithubIcon, LinkedinIcon } from "./BrandIcons";

interface HeroProps {
  onOpenAi: () => void;
}

export function Hero({ onOpenAi }: HeroProps) {
  return (
    <section className="relative overflow-hidden border-b border-white/10 bg-grid-pattern">
      <NeuralGrid />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-gradient-to-tr from-cyan-500/15 via-indigo-500/10 to-transparent blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-20">
        <div className="grid items-center gap-8 lg:grid-cols-[1.35fr_0.65fr] lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-5"
          >
            {/* Mobile compact avatar + status header */}
            <div className="flex items-center gap-3.5 lg:block">
              <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl border border-cyan-400/30 bg-black lg:hidden">
                <Image
                  src={PORTFOLIO.avatar}
                  alt={PORTFOLIO.name}
                  fill
                  priority
                  sizes="56px"
                  className="object-cover object-top"
                />
              </div>

              <div className="inline-flex flex-wrap items-center gap-x-2 gap-y-1 rounded-2xl border border-emerald-400/25 bg-emerald-500/10 px-3 py-1.5 text-[11px] font-medium text-emerald-300 sm:rounded-full sm:px-3.5 sm:text-xs">
                <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                <span>{PORTFOLIO.role} @ {PORTFOLIO.company}</span>
                <span className="hidden text-emerald-500/60 sm:inline">·</span>
                <span className="inline-flex items-center gap-1 text-zinc-300">
                  <MapPin className="h-3 w-3 text-emerald-300" />
                  Gurugram, India
                </span>
              </div>
            </div>

            <div className="space-y-3 sm:space-y-4">
              <h1 className="text-3xl font-semibold tracking-tight text-white sm:text-5xl lg:text-[3.25rem] lg:leading-[1.1]">
                {PORTFOLIO.name}
              </h1>
              <p className="max-w-2xl text-base font-medium leading-relaxed text-cyan-200/90 sm:text-xl">
                {PORTFOLIO.headline}
              </p>
              <p className="max-w-2xl text-sm leading-relaxed text-zinc-400 sm:text-base">
                {PORTFOLIO.subheadline}
              </p>
            </div>

            {/* Mobile-friendly 2-row CTA grid on phone, flex row on desktop */}
            <div className="grid grid-cols-2 gap-2.5 pt-1 sm:flex sm:flex-wrap sm:items-center sm:gap-3">
              <a
                href="#projects"
                className="col-span-2 inline-flex items-center justify-center gap-2 rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-zinc-950 transition hover:bg-zinc-200 sm:col-span-1"
              >
                <span>View AI Systems</span>
                <ArrowDownRight className="h-4 w-4" />
              </a>

              <button
                type="button"
                onClick={onOpenAi}
                className="col-span-2 inline-flex items-center justify-center gap-2 rounded-xl border border-cyan-400/35 bg-cyan-500/10 px-5 py-2.5 text-sm font-medium text-cyan-200 transition hover:border-cyan-400/60 hover:bg-cyan-500/20 sm:col-span-1"
              >
                <Bot className="h-4 w-4 text-cyan-300" />
                <span>Ask My AI Assistant</span>
              </button>

              <a
                href={PORTFOLIO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-zinc-200 transition hover:border-white/25 hover:bg-white/[0.08]"
              >
                <LinkedinIcon className="h-4 w-4 text-sky-400" />
                <span>LinkedIn</span>
              </a>

              <a
                href={PORTFOLIO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-4 py-2.5 text-sm font-medium text-zinc-200 transition hover:border-white/25 hover:bg-white/[0.08]"
              >
                <GithubIcon className="h-4 w-4 text-zinc-300" />
                <span>GitHub</span>
              </a>
            </div>
          </motion.div>

          {/* Desktop portrait card */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="mx-auto hidden w-full max-w-[300px] lg:ml-auto lg:block"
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
          className="mt-8 grid grid-cols-2 gap-2.5 sm:mt-14 sm:grid-cols-4 sm:gap-3"
        >
          {PORTFOLIO.stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-white/10 bg-white/[0.02] p-3.5 backdrop-blur-sm sm:p-4"
            >
              <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-500 sm:text-xs">
                {stat.label}
              </p>
              <p className="mt-1 text-xl font-semibold text-white sm:text-2xl">{stat.value}</p>
              <p className="mt-0.5 text-[11px] text-zinc-400 sm:text-xs">{stat.detail}</p>
            </div>
          ))}
        </motion.div>

        <AiTraceWidget />
      </div>
    </section>
  );
}
