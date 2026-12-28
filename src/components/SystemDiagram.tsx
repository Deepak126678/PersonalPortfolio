import type { ReactNode } from "react";
import type { SystemKind } from "@/data/editorial";

type Variant = "overview" | "hero" | "detail";
type State = "idle" | "validated" | "review";

const descriptions = {
  email: "On EC2 instance 1, the Java 8 integration retrieves the Salesforce email and attachments. On EC2 instance 2, a Java 17 gateway selects format-specific instructions and a JSON schema for Gemini. Java 8 checks required fields and saves a draft for agency review before publication. The team compared prompt versions in Langfuse against expected JSON from more than 100 emails.",
  mcp: "Claude calls a remote MCP server using the chosen Salesforce connection. Query and metadata operations are separate from create and update operations. A Salesforce External Client App uses OAuth 2.0 to authorize API access to an organization.",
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
        <Stage boundary="EC2 1 · Java 8" state={ran ? "validated" : "idle"}>
          <Unit title="Inbound email" detail="Salesforce message ID"/>
          <Down/>
          <Unit title="Integration service" detail="Fetch email and attachments"/>
          <Down/>
          <Unit title="Apache POI" detail="Read tables and worksheets" tone="target"/>
        </Stage>
        <FlowArrow label="Prepared input"/>
        <Stage boundary="EC2 2 · Java 17" state={ran ? "validated" : "idle"}>
          <Unit title="AI gateway" detail="Format-specific rules and JSON schema"/>
          <Down/>
          <Unit title="Gemini" detail="Extract candidate fields"/>
        </Stage>
        <FlowArrow label="Candidate JSON"/>
        <Stage boundary="EC2 1 → Salesforce" state={state}>
          <Unit title="Validate fields" detail="Record structure and required fields" tone="gate"/>
          <div className="arch-split" aria-hidden="true"><span/><span/></div>
          <div className="arch-outcomes">
            <Unit title="Pass → draft" detail="Agency review" tone={state === "validated" ? "pass-selected" : "pass"}/>
            <Unit title="Fail → stop" detail="Identify invalid fields" tone={state === "review" ? "fail-selected" : "fail"}/>
          </div>
          <Down/>
          <Unit title="Source email status" detail="Track processing outcome" tone="target"/>
        </Stage>
      </div>
      <div className="arch-control arch-eval arch-offline">
        <div className="arch-control-header"><strong>Langfuse · prompt evaluation</strong><span>Regression testing</span></div>
        <div className="arch-auth-flow"><span>100+ emails and expected JSON</span><b aria-hidden="true">→</b><span>Compare outputs and refine</span><b aria-hidden="true">→</b><span>Retest prompt versions</span></div>
      </div>
    </>
  );
}

function McpDiagram() {
  return (
    <>
      <div className="arch-flow">
        <Stage boundary="Claude">
          <Unit title="Custom connector" detail="Discover & invoke MCP tools">
            <div className="arch-code-rows"><code>tools/list</code><code>tools/call</code></div>
          </Unit>
          <span className="arch-footnote">Tool arguments ⇄ results</span>
        </Stage>
        <FlowArrow label="MCP messages"/>
        <Stage boundary="Custom MCP server">
          <Unit title="FastMCP tools" detail="Profile vocabulary & access"/>
          <Down/>
          <div className="arch-tool-matrix">
            <div><span className="arch-mode">READ</span><strong>SOQL query</strong><strong>Field descriptions</strong></div>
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
        <div className="arch-control-header"><strong>OAuth 2.0 authorization</strong><span>Choose a saved connection</span></div>
        <div className="arch-auth-flow"><span>External Client App</span><b aria-hidden="true">→</b><span>Salesforce SSO</span><b aria-hidden="true">→</b><span>Use for Claude</span></div>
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
      <figcaption className="arch-caption"><span>{kind === "email" ? "Salesforce integration and AI microservice" : kind === "mcp" ? "MCP tools · CRM authorization" : "Document rendering · integration paths"}</span><span>Conceptual</span></figcaption>
      {kind === "email" ? <EmailDiagram state={state}/> : kind === "mcp" ? <McpDiagram/> : <DocumentDiagram/>}
    </figure>
  );
}
