"use client";

import { useState } from "react";
import { ArrowRight, Cloud, Fingerprint, BookOpen, Bot, Database } from "lucide-react";
import s from "./McpArchitecture.module.css";

export function McpArchitecture() {
  const [curated, setCurated] = useState(true);
  const date = curated ? "Event_Date__c" : "CloseDate";
  const stages = [
    { Icon: Bot, name: "AI agent", action: "Discover objects", detail: "Find bookings and inspect their dates." },
    { Icon: BookOpen, name: "MCP server", action: curated ? "Profile vocabulary" : "Live metadata", detail: curated ? "Booking → Opportunity. Event date → Event_Date__c." : "Opportunity has two dates. Their business meanings are missing." },
    { Icon: Database, name: "Agent → MCP", action: "Build & check SOQL", detail: "Filter on " + date + ". Check query restrictions." },
    { Icon: Cloud, name: "Salesforce", action: "Execute as user", detail: "Return matching records to the agent via MCP." },
  ];

  return (
    <figure className={s.panel} aria-label="Interactive Salesforce MCP query example">
      <figcaption className={s.caption}>
        <span className="micro">Query walkthrough · Fictional venue team</span>
        <span>Today is 8 April</span>
      </figcaption>
      <div className={s.intro}>
        <p>“Which confirmed bookings take place next month?”</p>
        <div role="group" aria-label="Context supplied to the agent" className={s.switcher}>
          {[false, true].map(mode => <button key={String(mode)} type="button" aria-pressed={mode === curated}
            onClick={() => setCurated(mode)}>{mode ? "Business context" : "Field names only"}</button>)}
        </div>
      </div>
      <div className={s.identity}>
        <Fingerprint size={20} aria-hidden="true"/> Salesforce SSO
        <span>OAuth 2.0 + PKCE</span><span>Organization</span><span>Events profile</span>
      </div>
      <ol className={s.flow}>
        {stages.map(({ Icon, name, action, detail }, index) => (
          <li key={name}>
            <div><Icon size={19} aria-hidden="true"/>{name}</div>
            <strong>{action}</strong>
            <p>{detail}</p>
            {index < stages.length - 1 && <ArrowRight className={s.arrow} size={19} aria-hidden="true"/>}
          </li>
        ))}
      </ol>
      <div className={s.output} aria-live="polite">
        <div className={s.query}>
          <span className="micro">Illustrative SOQL</span>
          <code>SELECT Name FROM Opportunity<br/>WHERE StageName = &apos;Confirmed&apos;<br/>AND <mark>{date}</mark> = NEXT_MONTH</code>
        </div>
        <div className={s.result}>
          <span className="micro">Same booking · {curated ? "Included" : "Missed"}</span>
          <strong>Gallery dinner</strong>
          <p>Confirmed 3 April · Event 16 May</p>
          <p>{curated ? "The event falls in May, so the booking appears." : "Filtering by confirmation date skips the May event."}</p>
        </div>
      </div>
      <p className={s.note}>Switch context to compare two possible queries. This example uses fictional data and makes no live requests.</p>
    </figure>
  );
}
