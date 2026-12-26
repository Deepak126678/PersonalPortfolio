"use client";

import { useEffect, useRef, useState, type FormEvent } from "react";
import { Send, X } from "lucide-react";

interface Message {
  role: "user" | "assistant";
  content: string;
}
interface AiAssistantModalProps {
  open: boolean;
  onClose: () => void;
}

const SUGGESTIONS = [
  "What did Deepak contribute to the email automation project?",
  "How does his MCP integration work?",
  "Tell me about document generation.",
  "What certifications does Deepak hold?",
];

export function AiAssistantModal({ open, onClose }: AiAssistantModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const bottomRef = useRef<HTMLDivElement>(null);
  const [messages, setMessages] = useState<Message[]>([
    { role: "assistant", content: "Ask me about Deepak's engineering work, case studies, skills or credentials. I'll answer from the portfolio's knowledge base." },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    else if (!open && dialog.open) dialog.close();
  }, [open]);

  useEffect(() => {
    if (open) bottomRef.current?.scrollIntoView({ block: "nearest" });
  }, [open, messages, loading]);

  async function send(message: string) {
    const question = message.trim();
    if (!question || loading) return;
    setInput("");
    setMessages((previous) => [...previous, { role: "user", content: question }]);
    setLoading(true);
    try {
      const response = await fetch("/api/chat", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ message: question }) });
      if (!response.ok) throw new Error("The assistant is unavailable.");
      const data = await response.json() as { reply?: string };
      setMessages((previous) => [...previous, { role: "assistant", content: data.reply || "I don't have a verified answer to that question." }]);
    } catch {
      setMessages((previous) => [...previous, { role: "assistant", content: "I couldn't reach the portfolio assistant. Please try again or explore the case studies." }]);
    } finally {
      setLoading(false);
    }
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void send(input);
  }

  return (
    <dialog ref={dialogRef} className="assistant-dialog" aria-labelledby="assistant-title" onCancel={(event) => { event.preventDefault(); onClose(); }} onClose={onClose} onClick={(event) => { if (event.target === event.currentTarget) onClose(); }}>
      <div className="assistant-header">
        <div><span className="micro accent">Portfolio assistant</span><h2 id="assistant-title">Ask about my work.</h2></div>
        <button type="button" className="assistant-close" aria-label="Close portfolio assistant" onClick={onClose}><X size={22} aria-hidden="true"/></button>
      </div>
      <div className="assistant-thread" role="log" aria-live="polite">
        {messages.map((message, index) => <div key={index} className={"assistant-message " + message.role}><span className="micro">{message.role === "user" ? "You" : "Assistant"}</span>{message.content}</div>)}
        {loading && <p className="fine-print" role="status">Finding relevant information…</p>}
        <div ref={bottomRef}/>
      </div>
      {messages.length === 1 && <div className="assistant-suggestions">{SUGGESTIONS.map((suggestion) => <button key={suggestion} type="button" onClick={() => void send(suggestion)} disabled={loading}>{suggestion}</button>)}</div>}
      <form className="assistant-form" onSubmit={submit}>
        <label htmlFor="assistant-input" className="micro">Your question</label>
        <div className="assistant-input-row"><input id="assistant-input" type="text" value={input} onChange={(event) => setInput(event.target.value)} maxLength={600} placeholder="Ask about a case study…" required/><button className="button button-primary" type="submit" disabled={loading || !input.trim()} aria-label="Send question"><Send size={18} aria-hidden="true"/></button></div>
        <p className="fine-print">Answers are based on public portfolio information. Please don&apos;t enter personal or confidential data.</p>
      </form>
    </dialog>
  );
}
