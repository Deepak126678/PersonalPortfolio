import { ArrowRight, Building2, Cloud, Hospital, Server, Stethoscope } from "lucide-react";
import s from "./LocumArchitecture.module.css";

export function LocumArchitecture() {
  const validation = (
    <>
      <strong>4 · Validate the response</strong>
      <p>Check required fields, match existing vacancies and separate new shifts from updates.</p>
    </>
  );
  return (
    <figure className={s.map} aria-label="Locum vacancy workflow and AWS deployment">
      <figcaption className={s.caption}>From hospital request to published vacancy</figcaption>
      <div className={s.journey}>
        <div><Hospital aria-hidden="true"/><p><strong>Hospital</strong>Emails a locum request and rota</p></div>
        <ArrowRight aria-hidden="true"/>
        <div><Building2 aria-hidden="true"/><p><strong>Staffing agency</strong>Reviews the Salesforce draft and publishes</p></div>
        <ArrowRight aria-hidden="true"/>
        <div><Stethoscope aria-hidden="true"/><p><strong>Medical staff</strong>View the job and apply</p></div>
      </div>
      <div className={s.caption}>Inside the agency workflow · two Amazon EC2 instances</div>
      <div className={s.endpoint}><Cloud aria-hidden="true"/><p><strong>1 · Salesforce inbound email</strong>Stores the request and sends its message ID to the integration.</p></div>
      <div className={s.hosts}>
        <div className={s.host}>
          <div className={s.header}><Server aria-hidden="true"/> EC2 instance 1 <span>Java 8</span></div>
          <div className={s.body}>
            <strong>2 · Salesforce integration</strong>
            <p>Fetch the email and files. Read Word tables and spreadsheet rows with Apache POI.</p>
            <div className={s.returnStep}><hr/>{validation}</div>
          </div>
        </div>
        <div className={s.exchange}>
          <div>Prepared email, files and options<i aria-hidden="true"/></div>
          <div><i aria-hidden="true"/>Candidate JSON</div>
        </div>
        <div className={s.host}>
          <div className={s.header}><Server aria-hidden="true"/> EC2 instance 2 <span>Java 17</span></div>
          <div className={s.body}>
            <strong>3 · Reusable AI gateway</strong>
            <p>Choose the instructions and JSON schema for the input. Assemble the model request and map the response.</p>
            <div className={s.model}>↕ Gemini API · external model<br/>Date context for “today”</div>
          </div>
        </div>
      </div>
      <div className={s.mobileReturn}><strong>Back on EC2 instance 1</strong>{validation}</div>
      <div className={s.results}>
        <div><strong>5 · Salesforce draft</strong>Save the vacancy and linked shifts for review.</div>
        <div><strong>Exception path</strong>Missing fields stop the write. Partial saves need reconciliation before retrying.</div>
      </div>
      <div className={s.review}><strong>6 · Human review before publication</strong>An agency employee checks the dates and shifts against the hospital request, corrects the draft and publishes the job for clinicians to apply.</div>
      <div className={s.evals}><strong>Prompt development · Langfuse</strong>100+ emails with reference JSON → LLM judge → revise and retest → selected templates for EC2 instance 2</div>
    </figure>
  );
}
