import type { ReactNode } from "react";
import type { SystemKind } from "@/data/editorial";

type Variant = "overview" | "hero" | "detail";
type State = "idle" | "validated" | "review";

const descriptions = {
  email: "Salesforce creates an EmailMessage record and sends its ID to the primary Spring Boot EC2 service, which retrieves the email and attachments via REST, selects prompts and calls a dedicated LLM EC2 service over private HTTP. Gemini returns candidate JSON to the primary service for validation and Salesforce record operations. The EmailMessage tracks success or processing errors. Langfuse supports offline prompt evaluation.",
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
        <Stage boundary="Salesforce · ingress" state={ran ? "validated" : "idle"}>
          <Unit title="Inbound Email Service" detail="Message body + attachments"/>
          <Down/>
          <Unit title="EmailMessage record" detail="Persist input · track processing"/>
          <Down label="Outbound JSON"/>
          <Unit title="Record ID only" detail="No bulky attachment payload" tone="target"/>
        </Stage>
        <FlowArrow label="ID reference"/>
        <Stage boundary="Two EC2 services" state={ran ? "validated" : "idle"}>
          <Unit title="Primary EC2 · Spring Boot" detail="REST retrieval · route · select prompt">
            <div className="arch-branches"><span>PDF · direct input</span><span>Excel · Base64 transport</span><span>Images · Base64 transport</span></div>
          </Unit>
          <Down label="Private HTTP · JSON"/>
          <Unit title="LLM EC2 · Gemini" detail="Extract candidate fields"/>
        </Stage>
        <FlowArrow label="Candidate JSON"/>
        <Stage boundary="Primary EC2 → Salesforce" state={state}>
          <Unit title="Validate & sanitize" detail="Field checks · business rules" tone="gate"/>
          <div className="arch-split" aria-hidden="true"><span/><span/></div>
          <div className="arch-outcomes">
            <Unit title="Pass → CRM" detail="Shifts · vacancies · related records" tone={state === "validated" ? "pass-selected" : "pass"}/>
            <Unit title="Fail → stop" detail="Error code · message · phase" tone={state === "review" ? "fail-selected" : "fail"}/>
          </div>
          <Down/>
          <Unit title="EmailMessage status" detail="Processed or error" tone="target"/>
        </Stage>
      </div>
      <div className="arch-control arch-eval arch-offline">
        <div className="arch-control-header"><strong>Offline evaluation · Langfuse</strong><span>Prompt refinement, separate from runtime</span></div>
        <div className="arch-auth-flow"><span>~100 verified examples</span><b aria-hidden="true">→</b><span>Compare JSON · LLM judge</span><b aria-hidden="true">→</b><span>Refine · regression check</span></div>
      </div>
      <div className="arch-legend"><span><i className="arch-legend-solid"/> Runtime data path</span><span><i className="arch-legend-dashed"/> Offline evaluation</span></div>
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
      <figcaption className="arch-caption"><span>{kind === "email" ? "ID-based ingest · two-service extraction · CRM" : kind === "mcp" ? "MCP tools · CRM authorization" : "Document rendering · integration paths"}</span><span>Conceptual</span></figcaption>
      {kind === "email" ? <EmailDiagram state={state}/> : kind === "mcp" ? <McpDiagram/> : <DocumentDiagram/>}
    </figure>
  );
}
