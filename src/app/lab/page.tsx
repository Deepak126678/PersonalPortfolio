import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { EmailSimulation } from "@/components/EmailSimulation";

export const metadata: Metadata = {
  title: "Engineering lab",
  description: "Explore a synthetic email-to-record workflow and the role of validation in AI-assisted automation.",
};

export default function LabPage() {
  return (
    <main id="main-content" className="page-width article-page">
      <div className="article-header lab-intro">
        <p className="micro accent">Engineering lab</p>
        <h1>Explore how a system <em>works.</em></h1>
        <p>Try a simplified email-to-record workflow with fictional requests. Change the input, run validation and observe how invalid data is stopped before a record can be created.</p>
      </div>
      <div className="lab-detail-grid">
        <EmailSimulation detailed />
        <div className="lab-explanation">
          <h2>Why a validation boundary matters</h2>
          <p>A model may return a structured response that looks plausible but does not satisfy the business rules. This demonstration isolates the validation step after an illustrative extraction.</p>
          <h3>Try three scenarios</h3>
          <ul><li>A complete request that passes validation.</li><li>A request with a missing date.</li><li>A request with an unrecognized shift type.</li></ul>
          <Link href="/work/email-intelligence" className="underline-link">Read the related case study <ArrowUpRight size={17} aria-hidden="true"/></Link>
        </div>
      </div>
    </main>
  );
}
