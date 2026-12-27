"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Search, X } from "lucide-react";
import { profile } from "@/data/editorial";

type Props = { open: boolean; onClose: () => void; onOpenAi: () => void };

const destinations = [
  { label: "Selected work", href: "/#projects" },
  { label: "Engineering lab", href: "/lab" },
  { label: "Notes and experiments", href: "/#notes" },
  { label: "About and experience", href: "/#about" },
  { label: "Credentials", href: "/#skills" },
  { label: "Contact", href: "/#contact" },
  { label: "LinkedIn", href: profile.linkedin },
  { label: "GitHub", href: profile.github },
];

export function CommandPalette({ open, onClose, onOpenAi }: Props) {
  const ref = useRef<HTMLDialogElement>(null);
  const [query, setQuery] = useState("");
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    else if (!open && dialog.open) dialog.close();
  }, [open]);
  const choices = destinations.filter((entry) => entry.label.toLowerCase().includes(query.toLowerCase()));
  const showAi = "ask portfolio assistant ai".includes(query.toLowerCase());
  return (
    <dialog ref={ref} className="assistant-dialog command-dialog" aria-labelledby="command-title" onCancel={(event) => { event.preventDefault(); onClose(); }} onClose={onClose}>
      <div className="assistant-header"><h2 id="command-title">Find a page.</h2><button type="button" className="assistant-close" aria-label="Close quick navigation" onClick={onClose}><X size={22} aria-hidden="true"/></button></div>
      <div className="command-search"><Search size={18} aria-hidden="true"/><input aria-label="Search portfolio pages" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search pages and actions…"/></div>
      <div className="command-list">
        {choices.map(({ label, href }) => href.startsWith("/") ? <Link key={href} href={href} onClick={onClose}>{label}<ArrowUpRight size={16} aria-hidden="true"/></Link> : <a key={href} href={href} target="_blank" rel="noreferrer" onClick={onClose}>{label}<ArrowUpRight size={16} aria-hidden="true"/></a>)}
        {showAi && <button type="button" onClick={() => { onClose(); onOpenAi(); }}>Ask portfolio assistant<ArrowUpRight size={16} aria-hidden="true"/></button>}
        {!choices.length && !showAi && <p className="fine-print">No matching pages or actions.</p>}
      </div>
    </dialog>
  );
}
