import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { caseStudies, findCaseStudy } from "@/data/editorial";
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
  const next = caseStudies[(caseStudies.indexOf(study) + 1) % caseStudies.length];
  return (
    <main id="main-content" className="page-width article-page">
      <Link href="/#projects" className="back-link"><ArrowLeft size={17} aria-hidden="true"/> Selected work</Link>
      <div className="article-header">
        <p className="micro accent">{study.category} · Case study</p>
        <h1>{study.title}</h1>
        <p>{study.summary}</p>
      </div>
      <div className="article-architecture">
        <SystemDiagram kind={study.kind} variant="detail"/>
        <p className="fine-print">Conceptual diagram. Client-specific data and implementation details have been omitted.</p>
      </div>
      <div className="article-body">
        <aside className="article-aside">
          <p className="micro">Technology</p>
          <ul>{study.stack.map((tech) => <li key={tech}>{tech}</li>)}</ul>
          <nav aria-label="Case study contents">
            <a href="#problem">Problem</a><a href="#contribution">My contribution</a><a href="#architecture">Architecture</a><a href="#decisions">Decisions</a><a href="#validation">Validation</a>
          </nav>
        </aside>
        <div className="article-content">
          <section id="problem"><h2>The problem</h2><p>{study.problem}</p></section>
          <section id="contribution"><h2>My contribution</h2><p>{study.contribution}</p></section>
          <section id="architecture"><h2>How the system works</h2><ol className="architecture-list">{study.architecture.map((step) => <li key={step.title}><h3>{step.title}</h3><p>{step.detail}</p></li>)}</ol></section>
          <section id="decisions"><h2>Engineering decisions</h2>{study.decisions.map((decision) => <div className="decision" key={decision.title}><h3>{decision.title}</h3><p>{decision.detail}</p></div>)}</section>
          <section id="validation"><h2>Validation and scope</h2><p>{study.validation}</p></section>
          {study.kind === "email" && <Link href="/lab" className="button button-primary">Try the synthetic example <ArrowUpRight size={17} aria-hidden="true"/></Link>}
        </div>
      </div>
      <div className="article-next"><span className="micro">Next case study</span><Link className="underline-link" href={"/work/" + next.slug}>{next.title} <ArrowUpRight size={19} aria-hidden="true"/></Link></div>
    </main>
  );
}
