export const profile = {
  name: "Deepak Kumar Thakur",
  displayName: "Deepak Thakur.",
  role: "Salesforce & Backend Engineer",
  employer: "Wakencode Technologies",
  location: "Gurugram, India",
  email: "dt4418105@gmail.com",
  linkedin: "https://www.linkedin.com/in/deepak-kumar-thakur/",
  github: "https://github.com/Deepak126678",
  avatar: "/images/deepak.jpg",
  introduction:
    "I connect enterprise platforms, backend systems and AI to solve real business problems.",
  bio: "I'm an application developer at Wakencode Technologies. My work spans Salesforce application development, Java middleware, enterprise integrations and AI-assisted automation. I'm interested in the engineering decisions that make systems practical, maintainable and reliable.",
} as const;

export type SystemKind = "email" | "mcp" | "document";

export interface CaseStudyDeepDive {
  sections: Array<{
    id: string;
    title: string;
    paragraphs: string[];
    points?: Array<{ title: string; detail: string }>;
  }>;
  example?: {
    description: string;
    input: string;
    candidate: string;
    outcome: string;
    blockedOutcome: string;
  };
  lessons: Array<{ title: string; detail: string }>;
  references?: Array<{ title: string; url: string }>;
}

export interface CaseStudy {
  slug: string;
  kind: SystemKind;
  category: string;
  title: string;
  summary: string;
  problem: string;
  contribution: string;
  architecture: Array<{ title: string; detail: string }>;
  decisions: Array<{ title: string; detail: string }>;
  validation: string;
  stack: string[];
  deepDive?: CaseStudyDeepDive;
}

export const caseStudies: CaseStudy[] = [
  {
    slug: "email-intelligence",
    kind: "email",
    category: "Healthcare automation",
    title: "One email, two shifts",
    summary: "How we used Gemini to turn hospital rotas into Salesforce vacancy drafts, with the final call left to the staffing agency.",
    problem: "Before automation, an agency employee opened each hospital email, read the attached rota and searched Salesforce for an existing vacancy. They copied the specialty, dates and times into the right job, added the shifts and published the vacancy so clinicians could apply. A revised rota meant comparing the new request with what was already in Salesforce. A single change could be easy to miss in a workbook full of unchanged rows.",
    contribution: "I worked directly with the client to map that process and designed the JSON schema with my team. I built components for document parsing, prompt assembly and Salesforce integration, and ran Langfuse experiments to refine the extraction prompts. We deployed the existing Java 8 integration and the new Java 17 AI gateway on two separate Amazon EC2 instances.",
    architecture: [
      { title: "A hospital needs cover", detail: "The hospital asks for a general medicine locum. The dates are in an attached rota. Salesforce stores the email and passes its ID to the agency’s integration." },
      { title: "Read the rota", detail: "On the first EC2 instance, Java 8 retrieves the message and file. Apache POI preserves the rows and headings. The integration sends the prepared input to the AI gateway over HTTP." },
      { title: "Connect each shift to its date", detail: "On the second EC2 instance, the Java 17 gateway pairs spreadsheet instructions with a JSON schema. Gemini extracts the shifts and the gateway returns structured data to instance 1." },
      { title: "Check both shifts", detail: "Back on instance 1, Java checks the required dates, resolves the hospital account and looks for matching records before choosing which entries to create or update." },
      { title: "Save one vacancy", detail: "The integration saves a Salesforce draft with two linked shifts. It checks each save result before marking the email processed. Clinicians cannot apply yet." },
      { title: "The agency makes the call", detail: "Automation stops here. A reviewer checks the dates and shifts against the hospital’s rota, corrects any errors and decides whether to publish the job for clinicians to apply." },
    ],
    deepDive: {
      sections: [
        {
          id: "requirements",
          title: "One vacancy, two shifts",
          paragraphs: [
            "The first design question was what counted as one job. If the hospital needs the same role on two dates, creating a vacancy for every spreadsheet row could turn one request into two job listings. Putting both dates in a free-text description would make the shifts harder to update individually.",
            "We agreed on the distinction between vacancy details and individual shifts with the client. My team and I captured it in a JSON schema before tuning the prompts. In this example, the specialty belongs to the vacancy. Each date and time belongs to a separate shift linked to it.",
          ],
        },
        {
          id: "why-ai",
          title: "Why use AI for a rota?",
          paragraphs: [
            "A spreadsheet reader can tell us that a cell contains 13 January. It takes more context to recognize that a heading applies to several rows, or that “evening cover only” in the email narrows the request in the attachment.",
            "We used Gemini to interpret those relationships across different layouts and wording. We kept the predictable work in Java, including reading files, checking required fields, matching records and saving changes. A new shift should never be created just because a model returned valid JSON.",
          ],
        },
        {
          id: "model-selection",
          title: "Why Gemini, and why two models?",
          paragraphs: [
            "A hospital might put the job title in the email, the dates in a PDF and a correction in a single sentence. We wanted the model to read those pieces together. Gemini could take the PDF alongside the message text, while our Java code converted Word tables and spreadsheet rows into text that retained their structure.",
            "The gateway had two model roles. We prioritized reasoning across the source material on the first call, then gave the workflow a second chance if that call failed.",
          ],
          points: [
            { title: "Primary · Gemini 3.1 Pro Preview", detail: "The gateway defaulted to Pro for the work of connecting a heading, a row and an instruction in the email. For example, “evenings only” changes which rows of a full rota belong in the draft." },
            { title: "Fallback · Gemini 3.1 Flash-Lite Preview", detail: "If the primary generation call threw an exception, the gateway retried the same input once with Flash-Lite, a lower-latency model. A retry adds another call and can still fail if both models share the same outage." },
            { title: "What a retry cannot catch", detail: "A successful response with two swapped dates never triggers the fallback. That is why we compared outputs with reference answers in Langfuse and kept a human review step. The experiments described here evaluated prompt revisions, not a head-to-head model benchmark." },
          ],
        },
        {
          id: "prompt-context",
          title: "Composing the prompt at runtime",
          paragraphs: [
            "A spreadsheet and a short email can describe the same shift in different ways. Giving every request every spreadsheet rule would force the model to consider rows and columns even when the only input was a sentence. We split the prompt into components and assembled the relevant ones for each request.",
          ],
          points: [
            { title: "Choose the instructions", detail: "The gateway selects a general template or spreadsheet-specific instructions based on the request and attachment type. For example, a sheet might put a date above several rows and a specialty beside each time. The spreadsheet instructions can explain how to read those relationships." },
            { title: "Supply the business context", detail: "The service fills the template with the email text, relevant Salesforce options and attachment context. Java uses Apache POI to preserve spreadsheet rows, worksheet labels and Word tables during conversion." },
            { title: "Pair the instructions with a schema", detail: "The same selection controls the expected JSON structure. A workbook can contain multiple accounts, so the grouped schema keeps each account with its own entries. Changing the wording of a prompt does not require rewriting the Salesforce integration." },
          ],
        },
        {
          id: "relative-dates",
          title: "What date does “today” mean?",
          paragraphs: [
            "One extraction error was easy to miss. A hospital might write “We need a locum today for the evening shift.” Gemini could return a perfectly formatted date that was wrong. The word “today” gives the model no calendar date, and its training data cannot tell it when the request arrived.",
            "During development, we used tool calling to give Gemini a current date to work from. If the request arrives and is processed on 12 January 2027, the tool result anchors “today” to 12 January. A reviewer can then check that specific evening shift in the draft.",
            "Now imagine the email arrives at 11:55 pm and the extraction runs ten minutes later. The clock is correct, yet the job can be a day late. For delayed or replayed requests, a stronger reference is the original message timestamp interpreted in the hospital’s time zone. The agency reviewer can catch this discrepancy before publication.",
          ],
        },
        {
          id: "eval-testing",
          title: "Evaluating prompt versions in Langfuse",
          paragraphs: [
            "We built a reference dataset from more than 100 emails covering different message formats, attachment types and edge cases. Each example paired the original input with the expected JSON prepared against the agreed schema. The schema defined what a response could look like. The reference JSON defined the correct answer for that specific request.",
            "For our fictional rota, Gemini could return an evening shift on 12 January and a morning shift on 13 January. Both dates and both shift types are present. A schema check passes, but the reference JSON exposes the swap. This is the kind of mistake we wanted the evaluation to catch.",
          ],
          points: [
            { title: "Establish a baseline", detail: "I ran the initial prompt against the reference dataset in Langfuse. An LLM judge compared the extracted JSON for each email with its expected JSON. This gave us a baseline for evaluating subsequent prompt versions." },
            { title: "Diagnose failures", detail: "I traced mismatches back to the source email or attachment. For a misplaced shift, the questions were whether the source conversion preserved the heading, whether the instructions explained its scope and whether the schema could represent the relationship." },
            { title: "Check for regressions", detail: "After each prompt change, I reran the full dataset with the same evaluation criteria, including cases the previous version handled correctly. A change that helped a spreadsheet layout could introduce mistakes elsewhere." },
            { title: "Select the production prompts", detail: "We used the comparisons to choose the instructions deployed in the AI gateway. Langfuse supported development and evaluation. The application assembles the selected components when a new request arrives." },
          ],
        },
        {
          id: "service-design",
          title: "Why we used two EC2 instances",
          paragraphs: [
            "The existing integration ran on Java 8. The AI libraries we chose required a newer runtime. Upgrading the whole application would have expanded a shift automation project into a migration of existing dependencies and workflows, each needing regression testing.",
            "We kept the Salesforce integration on the first EC2 instance and deployed the AI gateway on a second instance running Java 17. The Java 8 application sends prepared input through an API and receives structured JSON. That let us adopt the newer libraries while keeping existing Salesforce operations on their current runtime.",
            "Reuse was the second reason. Another application could call the same service without embedding the Gemini client or managing its dependencies. A new use case would still need its own instructions, schema and evaluation examples. The reusable part is the model integration and request processing.",
          ],
        },
        {
          id: "patterns",
          title: "Design patterns in the implementation",
          paragraphs: [
            "The two services have different reasons to change. Here is how the code keeps a new rota format, a model change and a Salesforce rule from affecting the same set of classes.",
          ],
          points: [
            { title: "Pipeline and orchestrator", detail: "The orchestrator runs preparation, extraction, validation and persistence in sequence. Each step works with a shared request context. A validation failure stops the pipeline before it writes business records." },
            { title: "Gateway", detail: "The integration sends an extraction request to one API. The gateway owns the Gemini client and translates its response, so the Salesforce workflow does not have to understand the model SDK." },
            { title: "Factory", detail: "A factory creates the workflow and connects its steps to the services they need. The caller can start a workflow without constructing the model client, validators and Salesforce services itself." },
            { title: "Builder", detail: "The gateway uses a builder to package the rendered instructions, matching output schema and supported attachments. The model client receives a complete request without needing to know how a spreadsheet differs from an email." },
          ],
        },
        {
          id: "failure-tracking",
          title: "Handling revisions and partial saves",
          paragraphs: [
            "For a revised request, the integration looks up matching records, separates updates from inserts and keeps related entries linked. The distinction matters when a single email includes both a new shift and a change to an existing one.",
            "A missing required date stops the request before business records are written. A Salesforce error can occur later, after some entries have already been saved. The integration collects individual save errors and skips marking the email as processed when a save fails. Recovery then requires checking what was saved before retrying.",
          ],
        },
        {
          id: "testing",
          title: "Testing the Java workflow",
          paragraphs: [
            "The Java tests isolate document handling and workflow behavior from variation in model responses. Test doubles supply known outputs or simulate a failure.",
          ],
          points: [
            { title: "Did the input survive conversion?", detail: "A workbook test checks that column headings survive conversion to text. A separate PDF case checks that the attachment keeps its original format." },
            { title: "Did the right extraction path run?", detail: "A test double counts calls to each path. For a grouped response, the test also checks that the original groups remain available and the combined list reaches the next step." },
            { title: "What happens when extraction fails?", detail: "A simulated exception verifies that the workflow reports failure, preserves the error message and calls the failure handler." },
          ],
        },
      ],
      example: {
        description: "The lab isolates the first shift from the fictional hospital rota in the walkthrough. It uses three simplified fields so you can see how a missing date changes the outcome.",
        input: "We need a general medicine locum for the morning of 12 January 2027.",
        candidate: '{\n  "date": "2027-01-12",\n  "shift": "Morning",\n  "specialty": "General medicine"\n}',
        outcome: "The date is valid, Morning is an allowed shift and the specialty is present. The lab accepts the entry for a simulated draft. Publication still requires a person to review it.",
        blockedOutcome: "If the date is missing or the shift is unknown, the lab flags the field for review and skips the simulated write.",
      },
      lessons: [
        { title: "Define correctness before tuning prompts", detail: "The same schema guided the reference answers in Langfuse and the Java objects that received the extraction." },
        { title: "Test relationships between fields", detail: "Two correct times assigned to the wrong dates are still a failed extraction. Examples with multiple entries make those mistakes visible." },
        { title: "Give each application a clear responsibility", detail: "The gateway interprets documents. The calling application owns the decision to change its records." },
      ],
      references: [
        { title: "Google · Gemini 3.1 Pro and complex reasoning", url: "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-3-1-pro/" },
        { title: "Google · Gemini 3.1 Flash-Lite and low-latency workloads", url: "https://blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-3-1-flash-lite/" },
        { title: "Google Cloud · Function calling and date context", url: "https://docs.cloud.google.com/gemini/platform/models/tools/function-calling" },
        { title: "Google Cloud · Example of a custom date tool", url: "https://cloud.google.com/blog/topics/developers-practitioners/tools-make-an-agent-from-zero-to-assistant-with-adk" },
        { title: "Schema-Driven Information Extraction from Heterogeneous Tables · Findings of EMNLP 2024", url: "https://aclanthology.org/2024.findings-emnlp.600/" },
        { title: "ExtractBench · Evaluating complex structured extraction", url: "https://arxiv.org/abs/2602.12247" },
        { title: "Langfuse · Evaluating experiments against a reference dataset", url: "https://langfuse.com/docs/evaluation/get-started/evaluate-experiments" },
        { title: "Langfuse · Comparing prompt versions", url: "https://langfuse.com/docs/evaluation/experiments/experiments-via-ui" },
        { title: "Langfuse · LLM-as-a-Judge evaluators", url: "https://langfuse.com/docs/evaluation/evaluation-methods/llm-as-a-judge" },
      ],
    },
    decisions: [
      { title: "Keep publication with the agency", detail: "A required-field check can detect a blank date. It cannot tell whether a valid date is the one the hospital intended. Requiring review adds a step, but gives the agency a chance to correct an error before clinicians see the job." },
      { title: "A separate service adds a network dependency", detail: "We avoided a full Java migration and gained a service other applications could call. In return, we had to handle unavailable services, failed requests and compatibility between independently deployed applications." },
      { title: "Format-specific instructions need broader tests", detail: "A spreadsheet template gives us precise control over row and column interpretation. Maintaining multiple templates also means testing that each input selects the right instructions and schema." },
      { title: "Validate the whole request before saving", detail: "A missing required field holds back otherwise complete entries. That makes corrections more predictable, though it cannot prevent partial failures once Salesforce starts saving records." },
    ],
    validation: "The Langfuse dataset measures how prompt versions perform on the cases we collected. New layouts can introduce new errors. A plausible date copied from the wrong row can still pass a required-field check. The public lab uses fictional data and simplified validation rules, with no model calls or Salesforce writes.",
    stack: ["Salesforce", "Amazon EC2", "Java 8", "Java 17", "Spring Boot", "Apache POI", "Gemini", "Langfuse"],
  },
  {
    slug: "enterprise-mcp",
    kind: "mcp",
    category: "Systems integration",
    title: "Connecting enterprise systems to AI through MCP",
    summary: "A tool-oriented integration with Salesforce data, metadata and OAuth 2.0 authorization.",
    problem: "AI applications need a consistent interface for interacting with enterprise CRM data and operations. The integration must account for authorization and the different operations the underlying platform supports.",
    contribution: "I contributed to a custom Salesforce MCP server exposing SOQL queries, object metadata, record creation and updates. I developed a reusable Connected App package using an OAuth 2.0 authorization flow, allowing organizations to authorize the integration.",
    architecture: [
      { title: "AI client", detail: "A client discovers available MCP tools and requests an operation." },
      { title: "MCP tools", detail: "Tool calls expose supported record and metadata operations." },
      { title: "Authorization", detail: "The reusable Connected App uses OAuth 2.0 to authorize access to a Salesforce organization." },
      { title: "Salesforce API", detail: "SOQL queries, metadata, create and update requests are handled through Salesforce operations." },
    ],
    decisions: [
      { title: "Explicit tools over arbitrary access", detail: "Describe supported operations through a consistent protocol rather than coupling an AI client directly to every CRM API." },
      { title: "Organization-specific authorization", detail: "A Connected App flow separates authorization from the caller's tool request." },
      { title: "Separate reads from writes", detail: "Metadata and queries have different consequences from record creation and updates. A responsible integration should make that boundary clear." },
    ],
    validation: "The public diagram is conceptual and deliberately omits client configurations, credentials and proprietary implementation details. The lab uses mock CRM records and performs no external writes.",
    stack: ["Model Context Protocol", "OAuth 2.0", "Salesforce", "SOQL", "REST APIs"],
  },
  {
    slug: "document-generation",
    kind: "document",
    category: "Backend engineering",
    title: "Building flexible document generation workflows",
    summary: "Document rendering, dynamic PDF forms and responsive signature capture across different business scenarios.",
    problem: "Different business document formats have different presentation and form requirements. A single rendering path may not support every type of document or interaction.",
    contribution: "I implemented PDF generation workflows using Visualforce and LWC, including pdf-lib. I also developed a Java Spring Boot/Maven middleware application for PDF generation and AcroForm population using Apache PDFBox. On Salesforce Experience Cloud pages, I worked on responsive forms, live signature capture and uploads.",
    architecture: [
      { title: "Responsive form", detail: "A Salesforce form captures required data and, where needed, a signature or uploaded file." },
      { title: "Rendering route", detail: "The applicable rendering path is selected for the document's requirements." },
      { title: "PDF assembly", detail: "Visualforce, pdf-lib or PDFBox handles the relevant generation or AcroForm workflow." },
      { title: "Document output", detail: "Generated documents are returned to the corresponding business workflow." },
    ],
    decisions: [
      { title: "Match the renderer to the use case", detail: "Visualforce, client-side PDF manipulation and server-side AcroForms address different constraints." },
      { title: "Separate document assembly from business UI", detail: "Java middleware allows document-specific processing to remain a distinct integration surface." },
      { title: "Design for real form interactions", detail: "Signature capture and file uploads on responsive Experience Cloud forms are part of the end-user workflow, not just PDF rendering." },
    ],
    validation: "The published case study describes the approach without sharing proprietary templates, customer records, signatures or performance figures.",
    stack: ["Java", "Spring Boot", "Maven", "Apache PDFBox", "pdf-lib", "LWC", "Visualforce", "Experience Cloud"],
  },
];

export const certifications = [
  "Salesforce Certified Platform Administrator",
  "Salesforce Certified Platform Developer",
  "Salesforce Certified Experience Cloud Consultant",
  "Salesforce Certified Data 360 Consultant",
  "Salesforce Certified AIforce Foundations",
  "Salesforce Certified Agentforce Specialist",
  "Claude Certified Architect – Foundations",
] as const;

export const learningProjects = [
  {
    title: "Enterprise AI agent architecture notes",
    description: "Working notes on agent architecture, reasoning and trust boundaries.",
    url: profile.github + "/ai-agent-architecture-notes",
    label: "Architecture notes",
  },
  {
    title: "Distributed booking platform",
    description: "A hands-on backend project exploring concurrency, caching and distributed system design.",
    url: profile.github + "/distributed-booking-platform",
    label: "Backend lab",
  },
  {
    title: "Networking for system design",
    description: "Practical networking fundamentals and system design exercises.",
    url: profile.github + "/networking-for-system-design",
    label: "Fundamentals",
  },
] as const;

export function findCaseStudy(slug: string) {
  return caseStudies.find((study) => study.slug === slug);
}
