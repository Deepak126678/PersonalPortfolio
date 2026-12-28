import { ArticleContents } from "@/components/ArticleContents";
import { LocumArchitecture } from "@/components/LocumArchitecture";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { caseStudies, findCaseStudy } from "@/data/editorial";
import { McpArchitecture } from "@/components/McpArchitecture";
import { SystemDiagram } from "@/components/SystemDiagram";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return caseStudies.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const study = findCaseStudy((await params).slug);
  return study ? { title: study.title, description: study.summary } : { title: "Case study not found" };
}

export default async function CaseStudyPage({ params }: Props) {
  const study = findCaseStudy((await params).slug);
  if (!study) notFound();
  const deepDive = study.deepDive;
  const next = caseStudies[(caseStudies.indexOf(study) + 1) % caseStudies.length];
  return (
    <main id="main-content" className="page-width article-page">
      <Link href="/#projects" className="back-link"><ArrowLeft size={17} aria-hidden="true"/> Selected work</Link>
      <div className="article-header">
        <p className="micro accent">{study.category} · Case study</p>
        <h1 className="text-balance">{study.title}</h1>
        <p>{study.summary}</p>
      </div>
      {study.kind === "email" ? <LocumArchitecture steps={study.architecture}/> : study.kind === "mcp" ? <McpArchitecture/> : (
        <div className="article-architecture">
          <SystemDiagram kind={study.kind} variant="detail"/>
          <p className="fine-print">Conceptual diagram. Client-specific data and implementation details have been omitted.</p>
        </div>
      )}
      <div className="article-body">
        <ArticleContents stack={study.stack} sections={[
          ...(study.kind !== "document" ? [{ id: study.kind === "mcp" ? "trace" : "architecture", title: "System architecture" }] : []),
          { id: "problem", title: "The problem" },
          { id: "contribution", title: "My contribution" },
          ...(study.kind !== "email" ? [{ id: "architecture", title: study.kind === "mcp" ? "Connect Claude" : "Architecture" }] : []),
          ...(deepDive?.sections.map(({ id, title }) => ({ id, title })) ?? []),
          ...(deepDive?.example ? [{ id: "example", title: "Worked example" }] : []),
          { id: "decisions", title: "Engineering decisions" },
          { id: "validation", title: "Validation and scope" },
          ...(deepDive ? [{ id: "lessons", title: "Takeaways" }] : []),
          ...(deepDive?.references?.length ? [{ id: "references", title: "Technical references" }] : []),
        ]}/>
        <div className="article-content">
          <section id="problem"><h2>The problem</h2><p>{study.problem}</p></section>
          <section id="contribution"><h2>My contribution</h2><p>{study.contribution}</p></section>
          {study.kind !== "email" && <section id="architecture"><h2>{study.kind === "mcp" ? "Connecting Claude to an org" : "How the system works"}</h2><ol className="architecture-list">{study.architecture.map((step) => <li key={step.title}><h3>{step.title}</h3><p>{step.detail}</p></li>)}</ol></section>}
          {deepDive?.sections.map((section) => (
            <section id={section.id} key={section.id} className="deep-dive-section">
              <h2>{section.title}</h2>
              {section.paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
              {section.points?.length ? <dl className="detail-list">
                {section.points.map((point) => <div key={point.title}><dt>{point.title}</dt><dd>{point.detail}</dd></div>)}
              </dl> : null}
            </section>
          ))}
          {deepDive?.example && (
            <section id="example" className="case-example">
              <h2>Worked example</h2>
              <p>{deepDive.example.description}</p>
              <div className="example-flow">
                <div><h3>Incoming request</h3><pre>{deepDive.example.input}</pre></div>
                <div><h3>Candidate JSON</h3><pre>{deepDive.example.candidate}</pre></div>
              </div>
              <div className="example-outcomes">
                <div className="example-pass"><h3>Valid candidate</h3><p>{deepDive.example.outcome}</p></div>
                <div className="example-blocked"><h3>Invalid candidate</h3><p>{deepDive.example.blockedOutcome}</p></div>
              </div>
            </section>
          )}
          <section id="decisions"><h2>Engineering decisions</h2>{study.decisions.map((decision) => <div className="decision" key={decision.title}><h3>{decision.title}</h3><p>{decision.detail}</p></div>)}</section>
          <section id="validation"><h2>Validation and scope</h2><p>{study.validation}</p></section>
          {deepDive && <section id="lessons"><h2>Engineering takeaways</h2><dl className="detail-list">{deepDive.lessons.map((lesson) => <div key={lesson.title}><dt>{lesson.title}</dt><dd>{lesson.detail}</dd></div>)}</dl></section>}
          {deepDive?.references?.length ? <section id="references"><h2>Technical references</h2><ul className="article-references">{deepDive.references.map((reference) => <li key={reference.url}><a href={reference.url} target="_blank" rel="noreferrer">{reference.title} <ArrowUpRight size={15} aria-hidden="true"/></a></li>)}</ul></section> : null}
          {study.kind === "email" && <Link href="/lab" className="button button-primary">Try the synthetic example <ArrowUpRight size={17} aria-hidden="true"/></Link>}
        </div>
      </div>
      <div className="article-next"><span className="micro">Next case study</span><Link className="underline-link" href={"/work/" + next.slug}>{next.title} <ArrowUpRight size={19} aria-hidden="true"/></Link></div>
    </main>
  );
}
