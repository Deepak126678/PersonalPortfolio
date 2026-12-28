"use client";

import { useState } from "react";
import { Cloud, UserRound, Server, MessageSquare, ArrowRight, ArrowLeft } from "lucide-react";
import s from "./McpArchitecture.module.css";

const actors = {
  user: { name: "Coordinator", role: "User", Icon: UserRound },
  claude: { name: "Claude", role: "Conversation", Icon: MessageSquare },
  mcp: { name: "Connector", role: "MCP", Icon: Server },
  sf: { name: "Salesforce", role: "CRM", Icon: Cloud },
};
type Actor = keyof typeof actors;
type Scenario = {
  label: string;
  title: string;
  messages: [Actor, Actor, string][];
  result: string;
  explanation: string;
  sample: string;
};

const lanes: Actor[] = ["user", "claude", "mcp", "sf"];
const flows: Scenario[] = [
  {
    label: "Connect",
    title: "Which account will Claude use?",
    messages: [
      ["user", "claude", "Select connector"],
      ["claude", "mcp", "Request access"],
      ["user", "sf", "Sign in and review permissions"],
      ["sf", "user", "Confirm account and access"],
      ["claude", "user", "Ready to ask"],
    ],
    result: "Check the organization first",
    explanation: "Imagine a coordinator with access to two Salesforce environments. A test calendar can look real. Checking the organization before asking about upcoming events avoids a misleading answer.",
    sample: "Account       Venue coordinator\nOrganization  Event team\nCalendar      Production",
  },
  {
    label: "Ask",
    title: "Which bookings take place in May?",
    messages: [
      ["user", "claude", "Ask about May"],
      ["claude", "mcp", "May events"],
      ["mcp", "sf", "Request records"],
      ["sf", "mcp", "Visible records"],
      ["mcp", "claude", "Event details"],
      ["claude", "user", "Gallery dinner"],
    ],
    result: "Gallery dinner · 16 May",
    explanation: "The dinner belongs on the May calendar even though the customer confirmed it in April. The answer names the event date so the coordinator can check the interpretation.",
    sample: "Gallery dinner\n\nConfirmed     3 April\nTakes place   16 May",
  },
  {
    label: "Clarify",
    title: "What does “May bookings” mean?",
    messages: [
      ["user", "claude", "May bookings?"],
      ["claude", "user", "Which date?"],
      ["user", "claude", "Confirmation"],
      ["claude", "mcp", "Confirmed in May"],
      ["mcp", "sf", "Request records"],
      ["sf", "mcp", "No matches"],
      ["mcp", "claude", "Empty result"],
      ["claude", "user", "Explain dates"],
    ],
    result: "No bookings confirmed in May",
    explanation: "In this example the only visible event is the gallery dinner. It still takes place in May, but the confirmation happened in April. The answer changes because the question changed.",
    sample: "Same calendar, different questions\n\nEvents in May        1\nConfirmed in May     0",
  },
];

export function McpArchitecture() {
  const [selected, setSelected] = useState(1);
  const flow = flows[selected];
  return (
    <figure id="trace" className={s.panel} aria-label="Claude connector architecture">
      <figcaption className={s.header}>
        <span className="micro">Conceptual workflow · Fictional example</span>
        <div role="group" aria-label="Choose a workflow" className={s.switcher}>
          {flows.map(({ label }, i) => <button key={label} type="button" aria-pressed={i === selected}
            onClick={() => setSelected(i)}>{label}</button>)}
        </div>
      </figcaption>
      <div aria-live="polite" aria-atomic="true">
        <p className={s.title}>{flow.title}</p>
        <div className={s.diagram}>
          <div className={s.lanes} aria-hidden="true">
            {lanes.map(id => {
              const { Icon, role, name } = actors[id];
              return <div key={id}><Icon size={19}/><strong>{name}</strong><small>{role}</small></div>;
            })}
          </div>
          <ol className={s.messages}>
            {flow.messages.map(([from, to, label], index) => {
              const a = lanes.indexOf(from);
              const b = lanes.indexOf(to);
              return <li key={label} className={a < b ? s.forward : s.back}>
                <span className={s.number} aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
                <span className={s.route}>{actors[from].name} → {actors[to].name}</span>
                <span className={s.link} style={{ gridColumn: (2 + Math.min(a,b)) + " / span " + Math.abs(a-b) }}>
                  {a < b ? <ArrowRight size={17}/> : <ArrowLeft size={17}/>}
                  <span>{label}</span>
                </span>
              </li>;
            })}
          </ol>
        </div>
        <div className={s.outcome}>
          <div><span className="micro">Illustrative outcome</span><strong>{flow.result}</strong><p>{flow.explanation}</p></div>
          <pre>{flow.sample}</pre>
        </div>
      </div>
      <p className={s.note}>These diagrams illustrate a user journey. They simplify sign-in and use fictional records. No live connection is made.</p>
    </figure>
  );
}
