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
    category: "Enterprise AI",
    title: "Automating Salesforce shift creation from emails and attachments with Gemini",
    summary: "We connected a Java 8 application to a separate Java 17 AI service so it could read shift requests without a full migration. To choose the production prompts, we compared Gemini’s output against expected JSON for more than 100 emails in Langfuse.",
    problem: "A coordinator had to read each request, open the attachments, match dates and times to the right account, then search Salesforce and enter each shift or update an existing one. A two-line email could refer to an entire workbook. When a sender revised just one shift, the coordinator had to identify exactly what changed and keep the rest intact.",
    contribution: "I worked directly with the client to define the business requirements and designed the JSON schema with my team. I built components for document parsing, dynamic prompt assembly and Salesforce integration. I also ran Langfuse experiments to find extraction errors and refine the prompts we deployed.",
    architecture: [
      { title: "Retrieve the request", detail: "Salesforce stores the inbound message and passes its ID to the integration service. The service fetches the email and attachments, keeping large files out of the initial handoff." },
      { title: "Prepare the source material", detail: "The Java 8 integration reads the documents, gathers the relevant Salesforce options and sends the prepared request to the AI gateway." },
      { title: "Extract structured data", detail: "The Java 17 gateway assembles the instructions and output schema selected for the input, invokes Gemini and returns candidate records as JSON." },
      { title: "Apply the changes", detail: "The integration checks required fields, matches existing records and creates or updates shifts. For a complete request, this replaces retyping each row. Exceptions still need investigation." },
    ],
    deepDive: {
      sections: [
        {
          id: "requirements",
          title: "Defining a correct shift record",
          paragraphs: [
            "We worked with the client to establish what makes a request complete, which details apply to the whole booking, which belong to each shift and how to handle a revision.",
            "We translated those decisions into a JSON schema before experimenting with prompts. The schema described the fields, their types and how related entries fit together. It gave us a common definition of a correct answer for the evaluation dataset, the AI service and the Java code consuming its output.",
            "Consider a fictional event request for two venues on the same date. The morning shift belongs to Hall A and the evening shift to Hall B. An extraction that returns both venues and both times can still be wrong if it swaps the assignments. We needed to preserve those relationships in the JSON.",
          ],
        },
        {
          id: "why-ai",
          title: "Where AI earned its place",
          paragraphs: [
            "An email might say “Move the evening team to Friday and keep the morning as agreed.” A date parser can find Friday. It cannot tell us on its own which entry the sender wants to change. In a spreadsheet, that same relationship might be expressed by a column heading above a block of rows.",
            "Writing a parser for each sender would tie the workflow to layouts we could not control. We used Gemini to interpret wording and layout. We kept file conversion, required-field checks, record matching and Salesforce operations in code because those decisions follow explicit rules.",
          ],
        },
        {
          id: "prompt-context",
          title: "Composing the prompt at runtime",
          paragraphs: [
            "A spreadsheet and a short email can describe the same shift in different ways. Giving every request every spreadsheet rule would force the model to consider rows and columns even when the only input was a sentence. We split the prompt into components and assembled the relevant ones for each request.",
          ],
          points: [
            { title: "Choose the instructions", detail: "The gateway selects a general template or spreadsheet-specific instructions based on the request and attachment type. For example, a sheet might put a date above several rows and a venue beside each time. The spreadsheet instructions can explain how to read those relationships." },
            { title: "Supply the business context", detail: "The service fills the template with the email text, relevant Salesforce options and attachment context. Java uses Apache POI to preserve spreadsheet rows, worksheet labels and Word tables during conversion." },
            { title: "Pair the instructions with a schema", detail: "The same selection controls the expected JSON structure. A workbook can contain multiple accounts, so the grouped schema keeps each account with its own entries. Changing the wording of a prompt does not require rewriting the Salesforce integration." },
          ],
        },
        {
          id: "eval-testing",
          title: "Evaluating prompt versions in Langfuse",
          paragraphs: [
            "We built a reference dataset from more than 100 emails covering different message formats, attachment types and edge cases. Each example paired the original input with the expected JSON prepared against the agreed schema. The schema defined what a response could look like. The reference JSON defined the correct answer for that specific request.",
            "For the two-venue example, a response with the assignments reversed would satisfy the schema. Comparing it with the reference answer exposes the error. That distinction guided how we evaluated each prompt revision.",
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
          title: "Why we deployed a separate Java 17 service",
          paragraphs: [
            "The existing integration ran on Java 8. The AI libraries we chose required a newer runtime. Upgrading the whole application would have expanded a shift automation project into a migration of existing dependencies and workflows, each needing regression testing.",
            "We deployed the AI gateway on a separate instance running Java 17. The Java 8 application sends prepared input through an API and receives structured JSON. That let us adopt the newer libraries while keeping existing Salesforce operations on their current runtime.",
            "Reuse was the second reason. Another application could call the same service without embedding the Gemini client or managing its dependencies. A new use case would still need its own instructions, schema and evaluation examples. The reusable part is the model integration and request processing.",
          ],
        },
        {
          id: "patterns",
          title: "Design patterns in the implementation",
          paragraphs: [
            "The service boundary solved the runtime constraint. Inside the applications, we used smaller components so changes to document handling, model calls and record validation could be tested independently.",
          ],
          points: [
            { title: "Pipeline and orchestrator", detail: "The orchestrator runs preparation, extraction, validation and persistence in sequence. Each step works with a shared request context. A validation failure stops the pipeline before it writes business records." },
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
        description: "This fictional event request uses the lab’s simplified fields. Try removing the date or changing Morning to an unsupported shift type.",
        input: "Please schedule event support for the morning of 12 January 2027.",
        candidate: '{\n  "date": "2027-01-12",\n  "shift": "Morning",\n  "specialty": "Event support"\n}',
        outcome: "The date is valid, Morning is an allowed shift and the specialty is present. The lab marks the entry ready for a simulated write.",
        blockedOutcome: "If the date is missing or the shift is unknown, the lab flags the field for review and skips the simulated write.",
      },
      lessons: [
        { title: "Define correctness before tuning prompts", detail: "The same schema guided the reference answers in Langfuse and the Java objects that received the extraction." },
        { title: "Test relationships between fields", detail: "Two correct times assigned to the wrong venues are still a failed extraction. Examples with multiple entries make those mistakes visible." },
        { title: "Give each application a clear responsibility", detail: "The gateway interprets documents. The calling application owns the decision to change its records." },
      ],
      references: [
        { title: "Schema-Driven Information Extraction from Heterogeneous Tables · Findings of EMNLP 2024", url: "https://aclanthology.org/2024.findings-emnlp.600/" },
        { title: "ExtractBench · Evaluating complex structured extraction", url: "https://arxiv.org/abs/2602.12247" },
        { title: "Langfuse · Evaluating experiments against a reference dataset", url: "https://langfuse.com/docs/evaluation/get-started/evaluate-experiments" },
        { title: "Langfuse · Comparing prompt versions", url: "https://langfuse.com/docs/evaluation/experiments/experiments-via-ui" },
        { title: "Langfuse · LLM-as-a-Judge evaluators", url: "https://langfuse.com/docs/evaluation/evaluation-methods/llm-as-a-judge" },
      ],
    },
    decisions: [
      { title: "A separate service adds a network dependency", detail: "We avoided a full Java migration and gained a service other applications could call. In return, we had to handle unavailable services, failed requests and compatibility between independently deployed applications." },
      { title: "Format-specific instructions need broader tests", detail: "A spreadsheet template gives us precise control over row and column interpretation. Maintaining multiple templates also means testing that each input selects the right instructions and schema." },
      { title: "Validate the whole request before saving", detail: "A missing required field holds back otherwise complete entries. That makes corrections more predictable, though it cannot prevent partial failures once Salesforce starts saving records." },
    ],
    validation: "The Langfuse dataset measures how prompt versions perform on the cases we collected. New layouts can introduce new errors. A plausible date copied from the wrong row can still pass a required-field check. The public lab uses fictional data and simplified validation rules, with no model calls or Salesforce writes.",
    stack: ["Salesforce", "Java 8", "Java 17", "Spring Boot", "Apache POI", "Gemini", "Langfuse"],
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
