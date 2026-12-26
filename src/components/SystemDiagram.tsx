import { ArrowRight, Database, FileText, Mail, Server, ShieldCheck, Workflow } from "lucide-react";
import type { SystemKind } from "@/data/editorial";

const systems = {
  email: [
    { title: "Email + attachment", icon: Mail },
    { title: "Extraction & validation", icon: ShieldCheck },
    { title: "Structured record", icon: Database },
  ],
  mcp: [
    { title: "AI client", icon: Workflow },
    { title: "MCP tools + OAuth", icon: ShieldCheck },
    { title: "CRM operations", icon: Database },
  ],
  document: [
    { title: "Form + data", icon: FileText },
    { title: "Document renderer", icon: Server },
    { title: "PDF output", icon: FileText },
  ],
} as const;

export function SystemDiagram({ kind, active = -1 }: { kind: SystemKind; active?: number }) {
  return (
    <div className="diagram" aria-label={systems[kind].map((node) => node.title).join(", then ")}>
      <div className="diagram-flow">
        {systems[kind].map((node, index) => {
          const Icon = node.icon;
          return (
            <div className="diagram-step" key={node.title}>
              {index > 0 && <ArrowRight className="diagram-arrow" size={21} aria-hidden="true" />}
              <div className={"diagram-node" + (active >= index ? " diagram-node-active" : "")}>
                <Icon size={29} strokeWidth={1.45} aria-hidden="true" />
                <span>{node.title}</span>
              </div>
            </div>
          );
        })}
      </div>
      {kind === "email" && (
        <div className={"diagram-note" + (active === 1 ? " diagram-note-active" : "")}>
          <span>Incomplete or invalid → review required</span>
        </div>
      )}
      {kind === "mcp" && <div className="diagram-note"><span>Authorization boundary</span></div>}
      {kind === "document" && <div className="diagram-note"><span>Rendering path depends on use case</span></div>}
    </div>
  );
}
