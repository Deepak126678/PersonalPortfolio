"use client";

import { useState } from "react";
import { Cloud, PanelsTopLeft, Server, KeyRound, MessageSquare, ArrowRight, ArrowLeft } from "lucide-react";
import s from "./McpArchitecture.module.css";

const actors = {
  claude: { name: "Claude", role: "MCP client", Icon: MessageSquare },
  portal: { name: "Dashboard", role: "Browser", Icon: PanelsTopLeft },
  tools: { name: "MCP server", role: "Python · FastMCP", Icon: Server },
  auth: { name: "Auth service", role: "TypeScript", Icon: KeyRound },
  sf: { name: "Salesforce", role: "Selected org", Icon: Cloud },
};
type Actor = keyof typeof actors;
type Scenario = {
  label: string;
  title: string;
  lanes: Actor[];
  messages: [Actor, Actor, string][];
  result: string;
  explanation: string;
  sample: string;
};

const flows: Scenario[] = [
  {
    label: "Connect",
    title: "Choose the org Claude can use",
    lanes: ["claude", "portal", "auth", "sf"],
    messages: [
      ["claude", "auth", "Request authorization"],
      ["auth", "portal", "Open org picker"],
      ["portal", "sf", "Sign in with Salesforce"],
      ["sf", "auth", "Return OAuth code"],
      ["auth", "portal", "Connection ready"],
      ["portal", "auth", "Use for Claude"],
      ["auth", "claude", "Redirect with connector code"],
      ["claude", "auth", "Exchange code with PKCE verifier"],
    ],
    result: "One active connection",
    explanation: "Salesforce authorizes the connector. The user then chooses which saved connection Claude can use. A returning user can skip Salesforce sign-in while that connection is valid.",
    sample: "Dashboard selection\n\n  Sandbox       Saved\n  Production    Active for Claude",
  },
  {
    label: "Query",
    title: "Which bookings take place next month?",
    lanes: ["claude", "tools", "auth", "sf"],
    messages: [
      ["claude", "tools", "Request context"],
      ["tools", "auth", "Resolve grant"],
      ["auth", "tools", "Org credentials"],
      ["tools", "sf", "Look up user and profile"],
      ["tools", "claude", "Role & vocabulary"],
      ["claude", "tools", "Inspect schema"],
      ["tools", "claude", "Field meanings"],
      ["claude", "tools", "query_records"],
      ["tools", "sf", "Check policy, then send SOQL"],
      ["sf", "tools", "Matching records"],
      ["tools", "claude", "Tool result"],
    ],
    result: "Gallery dinner · 16 May",
    explanation: "It’s April. The dinner was confirmed on 3 April for 16 May. Claude selects the event date from the curated field descriptions. FastMCP builds the query. Filtering by CloseDate would miss this booking.",
    sample: "SELECT Id, Name, Event_Date__c\nFROM Opportunity\nWHERE StageName = 'Confirmed'\nAND Event_Date__c = NEXT_MONTH\nLIMIT 10",
  },
  {
    label: "Revoke",
    title: "What happens to the next tool call?",
    lanes: ["portal", "claude", "tools", "auth"],
    messages: [
      ["portal", "auth", "Revoke Claude access"],
      ["auth", "portal", "Grant removed"],
      ["claude", "tools", "query_records"],
      ["tools", "auth", "Resolve grant"],
      ["auth", "tools", "Grant invalid"],
      ["tools", "claude", "Access denied"],
    ],
    result: "Stopped before Salesforce",
    explanation: "A saved Salesforce connection can remain on the dashboard after revocation. Claude must obtain a new grant before the connector can run another query.",
    sample: "Connector grant    Revoked\nSalesforce query   Not sent\nNext action        Authorize again",
  },
];

export function McpArchitecture() {
  const [selected, setSelected] = useState(1);
  const flow = flows[selected];
  return (
    <figure id="trace" className={s.panel} aria-label="Claude connector architecture">
      <figcaption className={s.header}>
        <span className="micro">System architecture · Sequence diagram</span>
        <div role="group" aria-label="Choose a workflow" className={s.switcher}>
          {flows.map(({ label }, i) => <button key={label} type="button" aria-pressed={i === selected}
            onClick={() => setSelected(i)}>{label}</button>)}
        </div>
      </figcaption>
      <div aria-live="polite" aria-atomic="true">
        <p className={s.title}>{flow.title}</p>
        <div className={s.diagram}>
          <div className={s.lanes} aria-hidden="true">
            {flow.lanes.map(id => {
              const { Icon, role, name } = actors[id];
              return <div key={id}><Icon size={19}/><strong>{name}</strong><small>{role}</small></div>;
            })}
          </div>
          <ol className={s.messages}>
            {flow.messages.map(([from, to, label], index) => {
              const a = flow.lanes.indexOf(from);
              const b = flow.lanes.indexOf(to);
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
      <p className={s.note}>Fictional example · Arrows show logical messages. Browser redirects and repeated authorization checks are simplified.</p>
    </figure>
  );
}
