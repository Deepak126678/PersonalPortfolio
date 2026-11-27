"use client";

import { useEffect, useState } from "react";
import { Activity, CheckCircle2, Play, Terminal } from "lucide-react";

interface TraceStep {
  node: string;
  detail: string;
  latency: string;
  status: string;
}

const PIPELINES: Record<
  "locum" | "mcp",
  { label: string; badge: string; steps: TraceStep[] }
> = {
  locum: {
    label: "Locum Email AI",
    badge: "Eval >90%",
    steps: [
      {
        node: "INGEST",
        detail: "Hospital shift email + PDF/DOCX attachment parsed",
        latency: "42ms",
        status: "OK",
      },
      {
        node: "LANGCHAIN4J",
        detail: "Structured shift & specialty JSON extracted",
        latency: "310ms",
        status: "OK",
      },
      {
        node: "EVAL_GUARD",
        detail: "Schema & prompt monitor check (accuracy >90%)",
        latency: "18ms",
        status: "PASS",
      },
      {
        node: "SALESFORCE",
        detail: "Locum ATS shift record & Apex logic triggered",
        latency: "95ms",
        status: "SYNCED",
      },
    ],
  },
  mcp: {
    label: "Salesforce MCP",
    badge: "Client Prod",
    steps: [
      {
        node: "AGENT_INTENT",
        detail: "LLM requests live CRM shift & candidate context",
        latency: "14ms",
        status: "OK",
      },
      {
        node: "MCP_SERVER",
        detail: "Custom Salesforce MCP validates tool schema",
        latency: "22ms",
        status: "AUTH",
      },
      {
        node: "CRM_QUERY",
        detail: "SOQL & Flow context fetched with guardrails",
        latency: "88ms",
        status: "OK",
      },
      {
        node: "RESPONSE",
        detail: "Grounded CRM context returned to AI agent",
        latency: "12ms",
        status: "READY",
      },
    ],
  },
};

export function AiTraceWidget() {
  const [activeTab, setActiveTab] = useState<"locum" | "mcp">("locum");
  const [visibleCount, setVisibleCount] = useState(4);
  const [runId, setRunId] = useState(0);

  const pipeline = PIPELINES[activeTab];

  useEffect(() => {
    setVisibleCount(1);
    const timers: ReturnType<typeof setTimeout>[] = [];
    for (let i = 2; i <= pipeline.steps.length; i++) {
      timers.push(setTimeout(() => setVisibleCount(i), (i - 1) * 280));
    }
    return () => timers.forEach(clearTimeout);
  }, [activeTab, runId, pipeline.steps.length]);

  return (
    <div className="mt-10 rounded-2xl border border-white/10 bg-[#090b11]/90 p-4 shadow-xl shadow-cyan-950/15 backdrop-blur-md sm:p-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <Activity className="h-4 w-4 text-cyan-400" />
          <span className="font-mono text-xs font-semibold text-zinc-200">
            LIVE_SYSTEM_TRACE
          </span>
          <span className="rounded-full border border-emerald-400/25 bg-emerald-500/10 px-2 py-0.5 font-mono text-[10px] text-emerald-300">
            {pipeline.badge}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <div className="inline-flex rounded-lg border border-white/10 bg-white/[0.03] p-0.5">
            {(["locum", "mcp"] as const).map((key) => (
              <button
                key={key}
                type="button"
                onClick={() => setActiveTab(key)}
                className={`rounded-md px-2.5 py-1 font-mono text-[11px] transition ${
                  activeTab === key
                    ? "bg-cyan-500/20 text-cyan-200"
                    : "text-zinc-400 hover:text-zinc-200"
                }`}
              >
                {PIPELINES[key].label}
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => setRunId((n) => n + 1)}
            className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-zinc-300 transition hover:border-cyan-400/40 hover:text-cyan-200"
            title="Replay pipeline trace"
          >
            <Play className="h-3 w-3" />
            <span>Replay</span>
          </button>
        </div>
      </div>

      <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
        {pipeline.steps.map((step, idx) => {
          const active = idx < visibleCount;
          return (
            <div
              key={`${activeTab}-${step.node}`}
              className={`rounded-xl border p-3 transition-all duration-300 ${
                active
                  ? "border-cyan-400/25 bg-[#0d111a] opacity-100"
                  : "border-white/5 bg-[#07090e] opacity-35"
              }`}
            >
              <div className="flex items-center justify-between font-mono text-[10px]">
                <span className="inline-flex items-center gap-1 text-cyan-300">
                  <Terminal className="h-3 w-3" />
                  {step.node}
                </span>
                <span className="text-zinc-500">{step.latency}</span>
              </div>
              <p className="mt-1.5 text-xs leading-snug text-zinc-300">
                {step.detail}
              </p>
              <div className="mt-2 flex items-center gap-1 font-mono text-[10px] text-emerald-400">
                <CheckCircle2 className="h-3 w-3" />
                <span>{step.status}</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
