"use client";

import { useState } from "react";
import { ArrowRight, RotateCcw } from "lucide-react";
import { emailScenarios, runEmailSimulation } from "@/data/simulation";
import { SystemDiagram } from "./SystemDiagram";

export function EmailSimulation({ detailed = false }: { detailed?: boolean }) {
  const [selected, setSelected] = useState(0);
  const [result, setResult] = useState<ReturnType<typeof runEmailSimulation> | null>(null);
  const scenario = emailScenarios[selected];
  const output = result ? JSON.stringify({ ...result.fields, status: result.status }, null, 2) : JSON.stringify({ ...scenario.fields, status: "pending" }, null, 2);

  return (
    <section className={"lab-panel" + (detailed ? " lab-panel-detailed" : "")} aria-labelledby={detailed ? "lab-simulation-title" : "hero-simulation-title"}>
      <div className="lab-heading">
        <h2 id={detailed ? "lab-simulation-title" : "hero-simulation-title"}>Inside a system</h2>
        <span className="micro">Simulated workflow</span>
      </div>
      <SystemDiagram kind="email" variant={detailed ? "detail" : "hero"} active={result ? (result.status === "validated" ? 2 : 1) : -1} />
      <div className="simulation-control">
        <label className="micro" htmlFor={detailed ? "lab-example" : "hero-example"}>Example input</label>
        <select id={detailed ? "lab-example" : "hero-example"} value={selected} onChange={(event) => { setSelected(Number(event.target.value)); setResult(null); }}>
          {emailScenarios.map((item, index) => <option value={index} key={item.id}>{item.label}</option>)}
        </select>
      </div>
      {detailed && <p className="sample-input">{scenario.body}</p>}
      <div className="simulation-output-label micro">Structured output <span>(example)</span></div>
      <div className="simulation-output">
        <pre aria-live="polite">{output}</pre>
        <div className="simulation-actions">
          <button className="button button-outline" type="button" onClick={() => setResult(runEmailSimulation(scenario.fields))}>
            Run example <ArrowRight size={16} aria-hidden="true" />
          </button>
          {result && <button type="button" className="text-action" onClick={() => setResult(null)}><RotateCcw size={14} aria-hidden="true"/> Reset</button>}
        </div>
      </div>
      {result && (
        <div className={"simulation-status " + (result.status === "validated" ? "status-valid" : "status-review")} role="status">
          {result.status === "validated" ? "Validation passed. The record is ready for a simulated write." : result.issues.join(" ") + " No record would be written."}
        </div>
      )}
      {detailed && <p className="fine-print">This deterministic example uses fictional inputs. It does not invoke a model, connect to Salesforce or process real client information.</p>}
    </section>
  );
}
