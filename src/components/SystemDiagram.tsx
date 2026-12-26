import type { ReactNode } from "react";
import type { SystemKind } from "@/data/editorial";

type Variant = "overview" | "hero" | "detail";
type State = "idle" | "validated" | "review";

const descriptions = {
  email: "Inbound email and attachments enter Salesforce, then route through Spring Boot processing and Gemini extraction. Langfuse evaluates prompt output independently of runtime validation. Only validated records reach Salesforce; invalid records are stopped.",
  mcp: "An AI client invokes typed MCP tools. Query and metadata operations are separate from create and update operations. A Salesforce Connected App uses OAuth 2.0 to authorize API access to an organization.",
  document: "Experience Cloud forms supply data and, when required, signatures or uploaded files. Three alternative rendering approaches—Visualforce, LWC with pdf-lib, and Spring Boot with PDFBox—produce the document required by the business use case.",
} as const;

function FlowArrow({ label }: { label: string }) {
  return <div className="arch-flow-arrow" aria-label={label}><span className="arch-arrow-label">{label}</span><span className="arch-arrow-line" aria-hidden="true"/></div>;
}

function Stage({ boundary, children, state = "idle" }: { boundary: string; children: ReactNode; state?: State }) {
  return <div className={"arch-stage arch-stage-" + state}><span className="arch-boundary">{boundary}</span><div className="arch-stage-content">{children}</div></div>;
}

function Unit({ title, detail, children, tone = "" }: { title: string; detail?: string; children?: ReactNode; tone?: string }) {
  return <div className={"arch-unit" + (tone ? " arch-unit-" + tone : "")}><strong>{title}</strong>{detail && <span className="arch-detail">{detail}</span>}{children}</div>;
}

function Down({ label }: { label?: string }) {
  return <div className="arch-down" aria-hidden="true"><span />{label && <small>{label}</small>}</div>;
}

function EmailDiagram({ state }: { state: State }) {
  const ran = state !== "idle";
  return (
    <>
      <div className="arch-flow">
        <Stage boundary="Salesforce + middleware" state={ran ? "validated" : "idle"}>
          <Unit title="Inbound Email Service" detail="Body + attachments"/>
          <Down/>
          <Unit title="Attachment router" detail="Java · Spring Boot">
            <div className="arch-branches"><span>Body text</span><span>PDF</span><span>Other file types</span></div>
          </Unit>
          <span className="arch-footnote">Content-specific processing</span>
        </Stage>
        <FlowArrow label="Parsed content"/>
        <Stage boundary="Model extraction" state={ran ? "validated" : "idle"}>
          <Unit title="Gemini" detail="Structured prompt"/>
          <Down label="Candidate fields"/>
          <div className="arch-json"><span>{'{'}</span><span> &quot;date&quot;: …,</span><span> &quot;shift&quot;: …,</span><span> &quot;specialty&quot;: …</span><span>{'}'}</span></div>
          <div className="arch-control arch-eval"><strong>Langfuse evaluations</strong><span>Compare outputs ↔ refine prompts</span></div>
        </Stage>
        <FlowArrow label="Candidate JSON"/>
        <Stage boundary="CRM write boundary" state={state}>
          <Unit title="Validate & sanitize" detail="Field checks · business rules" tone="gate"/>
          <div className="arch-split" aria-hidden="true"><span/><span/></div>
          <div className="arch-outcomes">
            <Unit title="Pass → Salesforce" detail="Shifts · vacancies · related records" tone={state === "validated" ? "pass-selected" : "pass"}/>
            <Unit title="Fail → stop" detail="Review required · no write" tone={state === "review" ? "fail-selected" : "fail"}/>
          </div>
        </Stage>
      </div>
      <div className="arch-legend"><span><i className="arch-legend-solid"/> Runtime data path</span><span><i className="arch-legend-dashed"/> Prompt evaluation feedback</span></div>
    </>
  );
}

function McpDiagram() {
  return (
    <>
      <div className="arch-flow">
        <Stage boundary="AI application">
          <Unit title="MCP client" detail="Discover & invoke tools">
            <div className="arch-code-rows"><code>tools/list</code><code>tools/call</code></div>
          </Unit>
          <span className="arch-footnote">Tool arguments ⇄ results</span>
        </Stage>
        <FlowArrow label="MCP messages"/>
        <Stage boundary="Custom MCP server">
          <Unit title="Tool dispatch" detail="Supported CRM operations"/>
          <Down/>
          <div className="arch-tool-matrix">
            <div><span className="arch-mode">READ</span><strong>SOQL query</strong><strong>Object metadata</strong></div>
            <div><span className="arch-mode arch-mode-write">WRITE</span><strong>Record create</strong><strong>Record update</strong></div>
          </div>
        </Stage>
        <FlowArrow label="Authorized API calls"/>
        <Stage boundary="Salesforce organization">
          <Unit title="Salesforce APIs" detail="SOQL · records · metadata"/>
          <Down/>
          <Unit title="CRM objects" detail="Data and object definitions" tone="target"/>
          <span className="arch-footnote">Organization access boundary</span>
        </Stage>
      </div>
      <div className="arch-control arch-auth">
        <div className="arch-control-header"><strong>OAuth 2.0 authorization</strong><span>Separate from the MCP request path</span></div>
        <div className="arch-auth-flow"><span>Reusable Connected App</span><b aria-hidden="true">→</b><span>Org authorization</span><b aria-hidden="true">→</b><span>Authorized API access</span></div>
      </div>
      <div className="arch-legend"><span><i className="arch-legend-solid"/> Tool request / result</span><span><i className="arch-legend-dashed"/> Authorization flow</span></div>
    </>
  );
}

function DocumentDiagram() {
  return (
    <>
      <div className="arch-flow arch-document-flow">
        <Stage boundary="Salesforce Experience Cloud">
          <Unit title="Responsive form" detail="Business data input"/>
          <Down/>
          <div className="arch-form-fields"><span><b>01</b> Field values</span><span><b>02</b> Signature capture</span><span><b>03</b> File upload</span></div>
          <span className="arch-footnote">Inputs vary by business requirement</span>
        </Stage>
        <FlowArrow label="Select rendering approach"/>
        <Stage boundary="Alternative rendering paths">
          <div className="arch-renderer-list">
            <div className="arch-renderer"><span>Salesforce-native</span><strong>Visualforce</strong><small>PDF rendering</small></div>
            <div className="arch-renderer"><span>Client-side</span><strong>LWC + pdf-lib</strong><small>PDF manipulation</small></div>
            <div className="arch-renderer"><span>Server-side · REST</span><strong>Spring Boot + PDFBox</strong><small>AcroForm population</small></div>
          </div>
        </Stage>
        <FlowArrow label="PDF output"/>
        <Stage boundary="Business document">
          <div className="arch-paper" aria-label="Illustrative PDF document, not a client template"><span className="arch-paper-label">.PDF</span><span className="arch-paper-rule"/><span className="arch-paper-rule arch-paper-short"/><span className="arch-paper-field">Field values</span><span className="arch-paper-signature">Signature*</span></div>
          <Unit title="Generated PDF" detail="Returned to the corresponding workflow" tone="target"/>
          <span className="arch-footnote">*Where required</span>
        </Stage>
      </div>
      <div className="arch-legend"><span><i className="arch-legend-solid"/> One rendering approach per use case</span><span>Illustrative, not a client template</span></div>
    </>
  );
}

export function SystemDiagram({ kind, active = -1, variant = "overview" }: { kind: SystemKind; active?: number; variant?: Variant }) {
  const state: State = active >= 2 ? "validated" : active === 1 ? "review" : "idle";
  return (
    <figure className={"system-blueprint blueprint-" + variant + " blueprint-" + kind} aria-label={descriptions[kind]}>
      <figcaption className="arch-caption"><span>{kind === "email" ? "Ingestion · extraction · validation" : kind === "mcp" ? "MCP tools · CRM authorization" : "Document rendering · integration paths"}</span><span>Conceptual</span></figcaption>
      {kind === "email" ? <EmailDiagram state={state}/> : kind === "mcp" ? <McpDiagram/> : <DocumentDiagram/>}
    </figure>
  );
}
