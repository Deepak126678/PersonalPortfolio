"use client";

import { useRef, useState } from "react";
import { ArrowUpRight, ChevronRight, Cloud, Asterisk, X } from "lucide-react";
import { certifications, profile } from "@/data/editorial";

const groups = [
  { issuer: "Salesforce", icon: Cloud, titles: certifications.filter(t => t.startsWith("Salesforce")) },
  { issuer: "Anthropic", icon: Asterisk, titles: certifications.filter(t => t.startsWith("Claude")) },
];

export function Credentials() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [selected, select] = useState(0);
  const group = groups[selected];
  return (
    <section id="skills" aria-label="Certifications">
      <div className="credential-pair">
        {groups.map(({ issuer, icon: Icon, titles }, index) => (
          <button key={issuer} type="button" aria-haspopup="dialog"
            onClick={() => { select(index); dialog.current?.showModal(); }}>
            <Icon aria-hidden="true" size={25} strokeWidth={1.8}/>
            <span><strong>{issuer}</strong>{index === 0 ? `${titles.length} certifications` : "Claude Certified Architect"}</span>
            <ChevronRight aria-hidden="true" size={16}/>
          </button>
        ))}
      </div>
      <dialog className="assistant-dialog credential-dialog" ref={dialog} aria-labelledby="credential-heading"
        onClick={event => { if (event.target === event.currentTarget) dialog.current?.close(); }}>
        <div>
          <button className="credential-close" type="button" aria-label="Close certifications" onClick={() => dialog.current?.close()}><X size={19}/></button>
          <p className="micro accent">{profile.name}</p>
          <h2 id="credential-heading">{group.issuer} {group.titles.length === 1 ? "credential" : "certifications"}</h2>
          <ul>{group.titles.map(title => <li key={title}><group.icon size={21} aria-hidden="true"/>{title.replace("Salesforce Certified ", "")}</li>)}</ul>
          {selected === 0 && <>
            <p>Search for <strong>{profile.name}</strong> in Salesforce’s credential directory.</p>
            <a className="button button-primary" href="https://trailhead.salesforce.com/credentials/verification" target="_blank" rel="noreferrer">Verify on Salesforce <ArrowUpRight size={16}/></a>
          </>}
          <a className="underline-link" href={profile.linkedin + "details/certifications/"} target="_blank" rel="noreferrer">Certifications on LinkedIn <ArrowUpRight size={16}/></a>
        </div>
      </dialog>
    </section>
  );
}
