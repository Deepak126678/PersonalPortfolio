"use client";

import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, Check, Cloud, FileSpreadsheet, Mail, Pause, Play, RotateCcw, ScanLine, ShieldCheck, UserRoundCheck } from "lucide-react";
import type { CaseStudy } from "@/data/editorial";
import s from "./LocumArchitecture.module.css";

const STEP_MS = 1500;

const nodes = [
  { label: "Email", host: "Salesforce", icon: Mail },
  { label: "Prepare", host: "EC2 · 1", icon: FileSpreadsheet },
  { label: "Extract", host: "EC2 · 2", icon: ScanLine },
  { label: "Validate", host: "EC2 · 1", icon: ShieldCheck },
  { label: "Draft", host: "Salesforce", icon: Cloud },
  { label: "Review", host: "Agency", icon: UserRoundCheck },
];

function Evidence({ index, missing }: { index: number; missing: boolean }) {
  const day = missing ? "Missing date" : "13 Jan 2027";
  const shifts = <><div><span>Morning</span><b>12 Jan 2027</b></div><div><span>Evening</span><b className={missing ? s.error : undefined}>{day}</b></div></>;
  if (index === 0) return (
    <div className={s.paper}>
      <small>Hospital staffing office · Inbox</small>
      <strong>Locum cover for January</strong>
      <p>Could you arrange general medicine cover for the two shifts in the attached shift schedule?</p>
      <span className={s.file}><FileSpreadsheet size={16}/>January-schedule.xlsx</span>
    </div>
  );
  if (index === 2) return (
    <div className={s.code}>
      <small>AI gateway → EC2 instance 1</small>
      <pre>{JSON.stringify({specialty: "General medicine", morning: "2027-01-12", evening: missing ? null : "2027-01-13"}, null, 2)}</pre>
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

export function LocumArchitecture({ steps }: { steps: CaseStudy["architecture"] }) {
  const [index, setIndex] = useState(0);
  const [missing, setMissing] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const last = missing ? 3 : nodes.length - 1;
  const ended = index === last;
  const blocked = missing && index === 3;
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
        <span>Workflow simulation</span>
        <div className={s.scenarios} role="group" aria-label="Example request">
          {["Full schedule", "Missing date"].map((label, n) => (
            <button key={label} aria-pressed={missing === Boolean(n)} onClick={() => { setMissing(Boolean(n)); move(0); }}>{label}</button>
          ))}
        </div>
      </div>
      <ol className={s.rail} aria-label="Workflow steps">
        {nodes.map(({label, host, icon: Icon}, n) => (
          <li key={label} data-done={index > n}>
            <button disabled={n > last} aria-current={index === n ? "step" : undefined} onClick={() => move(n)}>
              <span>{n < index ? <Check/> : <Icon/>}</span>
              <strong>{label}</strong><small>{host}</small>
            </button>
          </li>
        ))}
      </ol>
      <div className={s.stage} aria-live="polite" aria-atomic="true">
        <div className={s.explain}>
          <small>Step {index + 1} of {last + 1} · {nodes[index].host}</small>
          <h2>{blocked ? "One blank cell stops the draft" : steps[index].title}</h2>
          <p>{blocked ? "Java flags the missing date before saving either shift. The complete row waits too, so the agency can correct the request as a whole." : steps[index].detail}</p>
        </div>
        <div className={s.sample} key={index}><Evidence index={index} missing={missing}/></div>
      </div>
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
        <span>Fictional data · No live writes</span>
        <button aria-label="Previous step" disabled={!index} onClick={() => move(index - 1)}><ArrowLeft/></button>
        <button aria-label="Next step" disabled={ended} onClick={() => move(index + 1)}><ArrowRight/></button>
      </div>
    </section>
  );
}
