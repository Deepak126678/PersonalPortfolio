"use client";

import { useEffect, useState } from "react";
import { Activity, ArrowLeft, ArrowRight, AlertTriangle, Braces, Cloud, Cpu, FlaskConical, Server, Sparkles, Zap, FileSpreadsheet, Mail, Pause, Play, RotateCcw, ScanLine, ShieldCheck, UserRoundCheck } from "lucide-react";
import type { CaseStudy } from "@/data/editorial";
import s from "./LocumArchitecture.module.css";

const STEP_MS = 1500;

const nodes = [
  { label: "Hospital email", host: "Salesforce", detail: "Message ID + attachments", icon: Mail },
  { label: "Document intake", host: "EC2 1 · Java 8", detail: "Email · tables · PDF files", icon: FileSpreadsheet },
  { label: "Prompt assembly", host: "EC2 2 · Java 17", detail: "Context · rules · JSON schema", icon: ScanLine },
  { label: "Record validation", host: "EC2 1 · Java 8", detail: "Fields · dates · record matching", icon: ShieldCheck },
  { label: "Vacancy draft", host: "Salesforce", detail: "Insert or update linked shifts", icon: Cloud },
  { label: "Agency review", host: "Human decision", detail: "Check details before publishing", icon: UserRoundCheck },
];

function ArchitectureMap({ index, last, retry, move }: { index: number; last: number; retry: boolean; move: (index: number) => void }) {
  const failed = last === 3 && index === 3;
  const link = (name: string, label: string, lit: boolean) => (
    <div className={s.wire} data-name={name} data-lit={lit} aria-hidden="true"><span>{label}</span><i/></div>
  );
  return (
    <div className={s.map} role="group" aria-label="System architecture. Select a numbered step to inspect it.">
      <div className={s.lane}><Cloud/>Salesforce CRM</div>
      <div className={s.lane}><Server/>EC2 instance 1<em>Java 8</em></div>
      <div className={s.lane}><Server/>EC2 instance 2<em>Java 17</em></div>
      <div className={s.lane}><Cpu/>Gemini API</div>
      {nodes.map(({ label, host, detail, icon: Icon }, n) => (
        <button key={label} className={s.node} data-step={n} disabled={n > last}
          aria-current={index === n ? "step" : undefined} aria-label={label}
          onClick={() => move(n)}>
          <span><Icon/><b>0{n + 1}</b></span>
          <strong>{label}</strong><small>{detail}</small><em>{host}</em>
        </button>
      ))}
      {link("id", "ID", index >= 1)}
      {link("post", "HTTP", index >= 2)}
      {link("call", "API", index >= 2)}
      {link("reply", "Result", index >= 2)}
      {link("json", "JSON", index >= 3)}
      {link("save", "Save", index >= 4)}
      {link("review", "Draft", index >= 5)}
      {link("stop", "Invalid", failed)}
      <div className={s.models} data-lit={index === 2} data-retry={retry && index >= 2}>
        <div><Sparkles/><span><small>Primary model</small>3.1 Pro Preview</span></div>
        <div className={s.retry}>{retry && index >= 2 ? "↓ Pro timed out" : "↓ On call failure"}</div>
        <div><Zap/><span><small>Retry once</small>3.1 Flash-Lite Preview</span></div>
      </div>
      <div className={s.mapping} data-lit={index === 2}><Braces/><strong>Response mapping</strong><small>Parse JSON · reject null</small></div>
      <div className={s.stop} data-failed={failed}><AlertTriangle/><span><strong>{failed ? "Missing date" : "Stop before save"}</strong><small>Flag email for correction</small></span></div>
      <div className={s.insights}>
        <a href="#observability"><Activity/><span><strong>Salesforce · observability ↗</strong><small>EmailMessage · status and errors</small></span></a>
        <a href="#eval-testing"><FlaskConical/><span><strong>Langfuse · evaluation ↗</strong><small>Compare prompts on 100+ emails</small></span></a>
      </div>
    </div>
  );
}

function Evidence({ index, missing, evenings }: { index: number; missing: boolean; evenings: boolean }) {
  const day = missing ? "Missing date" : "13 Jan 2027";
  const shifts = <>{(!evenings || index === 1) && <div><span>Morning</span><b>12 Jan 2027</b></div>}<div><span>Evening</span><b className={missing ? s.error : undefined}>{day}</b></div></>;
  if (index === 0) return (
    <div className={s.paper}>
      <small>Hospital staffing office · Inbox</small>
      <strong>Locum cover for January</strong>
      <p>{evenings ? "We need a general medicine locum for evenings only. The attached schedule also includes morning shifts." : "Could you arrange general medicine cover for the two shifts in the attached shift schedule?"}</p>
      <span className={s.file}><FileSpreadsheet size={16}/>January-schedule.xlsx</span>
    </div>
  );
  if (index === 2) return (
    <div className={s.code}>
      <small>AI gateway → EC2 instance 1</small>
      <pre>{JSON.stringify({specialty: "General medicine", morning: evenings ? undefined : "2027-01-12", evening: missing ? null : "2027-01-13"}, null, 2)}</pre>
    </div>
  );
  if (index === 3 && missing) return (
    <div className={s.paper}>
      <small className={s.error}>Validation stopped</small>
      <strong>Evening shift · date required</strong>
      <p>The second row has no date. Confirm it with the hospital before resubmitting.</p>
      <b>0 vacancies saved · 0 shifts saved</b>
    </div>
  );
  return (
    <div className={s.paper}>
      <small>{["", "January-schedule.xlsx", "", "Required dates present", "Salesforce · unpublished", "Agency review · unpublished"][index]}</small>
      <strong>General medicine · Locum</strong>
      {shifts}
      {index === 5 && <b>Awaiting approval</b>}
    </div>
  );
}

const eveningSteps = [
  { title: "The email narrows the request", detail: "The hospital needs evening cover. Its attachment includes the full schedule, so the email matters just as much as the file." },
  { title: "Keep both rows and the email", detail: "The Java 8 integration reads both rows and keeps the original request alongside them. The morning row is valid data, even though the hospital does not need it filled." },
  { title: "Apply the restriction", detail: "The Java 17 gateway combines the email, the schedule, Salesforce options and spreadsheet instructions. Gemini returns the evening shift on 13 January." },
  { title: "Check the extracted shift", detail: "Java checks the required fields and looks for existing records. A complete morning shift could pass these checks too, so the reviewer still needs the original email." },
  { title: "Save the requested shift", detail: "Salesforce receives one draft vacancy with one linked evening shift. The morning shift stays out of the draft." },
  { title: "Check the draft before publication", detail: "The recruiter compares the draft with the hospital’s request, confirms that only the evening shift is included and decides whether to publish." },
];

export function LocumArchitecture({ steps }: { steps: CaseStudy["architecture"] }) {
  const [index, setIndex] = useState(0);
  const [scenario, setScenario] = useState("Evenings only");
  const evenings = scenario === "Evenings only";
  const missing = scenario === "Missing date";
  const retry = scenario === "Model timeout";
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const last = missing ? 3 : nodes.length - 1;
  const ended = index === last;
  const blocked = missing && index === 3;
  const detail = blocked ? {
    title: "One blank cell stops the draft",
    detail: "Java flags the missing date before saving either shift. The complete row waits too, so the agency can correct the request as a whole.",
  } : retry && index === 2 ? {
    title: "The primary model times out",
    detail: "The Java 17 gateway retries the same input once with Gemini 3.1 Flash-Lite. In this simulation the retry succeeds. The response still goes through the same checks on EC2 instance 1.",
  } : evenings ? eveningSteps[index] : steps[index];
  const move = (next: number) => { setPlaying(false); setIndex(next); };

  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => {
      if (index + 1 === last) setPlaying(false);
      setIndex(index + 1);
    }, STEP_MS / speed);
    return () => clearTimeout(timer);
  }, [playing, index, last, speed]);

  return (
    <section id="architecture" aria-label="Interactive vacancy workflow" className={s.flow}>
      <div className={s.top}>
        <span>System architecture</span>
        <div className={s.scenarios} role="group" aria-label="Workflow scenario">
          {["Evenings only", "Full schedule", "Missing date", "Model timeout"].map((label) => (
            <button key={label} aria-pressed={scenario === label} onClick={() => { setScenario(label); move(0); }}>{label}</button>
          ))}
        </div>
      </div>
      <ArchitectureMap index={index} last={last} retry={retry} move={move}/>
      <div className={s.controls}>
        <button className={s.play} onClick={() => { if (ended) setIndex(0); setPlaying(!playing); }}>
          {playing ? <Pause/> : ended ? <RotateCcw/> : <Play/>}
          {playing ? "Pause" : ended ? "Replay" : index ? "Resume" : "Run workflow"}
        </button>
        <select className={s.speed} aria-label="Playback speed" value={speed} onChange={event => setSpeed(Number(event.target.value))}>
          <option value={0.5}>0.5×</option>
          <option value={1}>1×</option>
          <option value={2}>2×</option>
        </select>
        <span>Select a step to inspect · Simulated data</span>
        <button aria-label="Previous step" disabled={!index} onClick={() => move(index - 1)}><ArrowLeft/></button>
        <button aria-label="Next step" disabled={ended} onClick={() => move(index + 1)}><ArrowRight/></button>
      </div>
      <div className={s.stage} aria-live="polite" aria-atomic="true">
        <div className={s.explain}>
          <small>Step {index + 1} of {last + 1} · {nodes[index].host}</small>
          <h2>{detail.title}</h2>
          <p>{detail.detail}</p>
        </div>
        <div className={s.sample} key={index}><Evidence index={index} missing={missing} evenings={evenings}/></div>
      </div>
      <div className={s.trace} aria-label="Simulated Salesforce EmailMessage" role="group">
        <div><Activity size={18}/> Salesforce EmailMessage <small>Simulation</small></div>
        <dl>
          <div><dt>Processing status</dt><dd data-outcome={blocked ? "error" : index >= 4 ? "saved" : "pending"}>{blocked ? "Unprocessed" : index >= 4 ? "Processed" : "Pending outcome"}</dd></div>
          <div><dt>Error message</dt><dd>{blocked ? "Shift 2 is missing a start date." : "None"}</dd></div>
          <div><dt>Vacancy</dt><dd>{index >= 4 ? "Draft awaiting agency approval" : "No draft saved"}</dd></div>
        </dl>
      </div>
    </section>
  );
}
