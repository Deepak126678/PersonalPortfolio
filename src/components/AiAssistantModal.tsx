"use client";

import { useEffect, useRef, useState } from "react";
import { Bot, HelpCircle, Send, Sparkles, X } from "lucide-react";

interface Message {
  role: "user" | "assistant";
  content: string;
  meta?: {
    mode?: string;
    matched?: string;
    score?: number;
  };
}

interface AiAssistantModalProps {
  open: boolean;
  onClose: () => void;
}

const SUGGESTIONS = [
  "Tell me about his Custom Salesforce MCP project",
  "How did he achieve >90% AI accuracy?",
  "What is his tech stack?",
  "Share his certifications & education",
];

export function AiAssistantModal({ open, onClose }: AiAssistantModalProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content:
        "Hi! I'm Deepak's AI portfolio assistant. Ask me anything about his Custom Salesforce MCP Server, LangChain4j + Spring Boot AI pipeline, certifications, or GitHub projects.",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [showHelp, setShowHelp] = useState(false);
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (open) {
      bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, loading, open]);

  if (!open) return null;

  const sendMessage = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed || loading) return;

    setMessages((prev) => [...prev, { role: "user", content: trimmed }]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: trimmed }),
      });
      const data = await res.json();
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            data.reply ||
            "I couldn't process that right now—try asking about his MCP server or LangChain4j work!",
          meta: {
            mode: data.mode,
            matched: data.matched,
            score: data.score,
          },
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "Network error—please try again.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-0 backdrop-blur-sm sm:items-center sm:p-4"
      onClick={onClose}
    >
      <div
        className="flex h-[85dvh] w-full max-w-lg flex-col overflow-hidden rounded-t-2xl border border-white/15 bg-[#0b0d14] shadow-2xl sm:h-[540px] sm:rounded-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-white/10 px-4 py-3">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg border border-cyan-400/30 bg-cyan-500/15 text-cyan-300">
              <Bot className="h-4 w-4" />
            </span>
            <div>
              <h3 className="text-sm font-semibold text-white">Ask Deepak&apos;s AI</h3>
              <p className="font-mono text-[11px] text-emerald-400">
                ● grounded on verified profile data
              </p>
            </div>
          </div>

          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={() => setShowHelp((prev) => !prev)}
              className={`rounded-lg p-1.5 transition ${
                showHelp
                  ? "bg-cyan-500/20 text-cyan-300"
                  : "text-zinc-400 hover:bg-white/10 hover:text-white"
              }`}
              aria-label="How this AI works"
              title="How this AI works"
            >
              <HelpCircle className="h-4 w-4" />
            </button>

            <button
              type="button"
              onClick={onClose}
              className="rounded-lg p-1.5 text-zinc-400 transition hover:bg-white/10 hover:text-white"
              aria-label="Close AI Assistant"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {showHelp && (
          <div className="border-b border-cyan-400/20 bg-cyan-500/10 px-4 py-2.5 text-xs leading-relaxed text-cyan-100">
            <p className="font-semibold text-cyan-300">How Ask Deepak&apos;s AI Works</p>
            <p className="mt-1 text-zinc-300">
              1. <span className="font-medium text-white">Semantic Retrieval:</span> Embeds your question with <code className="font-mono text-cyan-200">all-MiniLM-L6-v2</code> and scores cosine similarity against verified portfolio chunks (with a lexical fallback if serverless ONNX is unavailable).
            </p>
            <p className="mt-1 text-zinc-300">
              2. <span className="font-medium text-white">Grounded Answer:</span> Returns the matched portfolio context directly, or synthesizes a conversational reply via Gemini/OpenAI when an API key is connected.
            </p>
          </div>
        )}

        {/* Messages */}
        <div className="flex-1 space-y-3 overflow-y-auto p-4">
          {messages.map((m, i) => (
            <div
              key={i}
              className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[85%] rounded-2xl px-3.5 py-2.5 text-xs leading-relaxed sm:text-sm ${
                  m.role === "user"
                    ? "bg-cyan-500/20 text-cyan-50 border border-cyan-400/30"
                    : "bg-white/[0.04] text-zinc-200 border border-white/10"
                }`}
              >
                {m.content.split("**").map((part, idx) =>
                  idx % 2 === 1 ? (
                    <strong key={idx} className="font-semibold text-white">
                      {part}
                    </strong>
                  ) : (
                    <span key={idx}>{part}</span>
                  )
                )}
                {m.meta && (m.meta.mode || m.meta.score !== undefined) && (
                  <div className="mt-2 flex flex-wrap items-center gap-1.5 border-t border-white/10 pt-1.5 font-mono text-[10px] text-zinc-400">
                    {m.meta.mode && (
                      <span className="rounded bg-white/[0.05] px-1.5 py-0.5 text-cyan-300">
                        {m.meta.mode}
                      </span>
                    )}
                    {m.meta.matched && (
                      <span className="rounded bg-white/[0.05] px-1.5 py-0.5 text-zinc-300">
                        chunk: {m.meta.matched}
                      </span>
                    )}
                    {typeof m.meta.score === "number" && (
                      <span className="rounded bg-white/[0.05] px-1.5 py-0.5 text-emerald-300">
                        cos: {m.meta.score}
                      </span>
                    )}
                  </div>
                )}
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex justify-start">
              <div className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/[0.04] px-3.5 py-2 text-xs text-zinc-400">
                <Sparkles className="h-3.5 w-3.5 animate-spin text-cyan-400" />
                <span>Thinking...</span>
              </div>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        {/* Suggestions */}
        <div className="flex gap-1.5 overflow-x-auto border-t border-white/10 px-4 py-2.5 sm:flex-wrap">
          {SUGGESTIONS.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => sendMessage(s)}
              className="shrink-0 rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 text-[11px] text-zinc-300 transition hover:border-cyan-400/40 hover:text-cyan-200"
            >
              {s}
            </button>
          ))}
        </div>

        {/* Input */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            sendMessage(input);
          }}
          className="flex items-center gap-2 border-t border-white/10 bg-[#06070a] p-3"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about MCP, LangChain4j, Salesforce, or skills..."
            className="flex-1 bg-transparent px-2 text-sm text-white placeholder-zinc-500 outline-none"
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-cyan-500 text-zinc-950 transition hover:bg-cyan-400 disabled:opacity-40"
            aria-label="Send message"
          >
            <Send className="h-4 w-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
