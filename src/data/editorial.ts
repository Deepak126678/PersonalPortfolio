export const profile = {
  name: "Deepak Kumar Thakur",
  displayName: "Deepak Thakur.",
  role: "Salesforce & Backend Engineer",
  employer: "Wakencode Technologies",
  location: "Gurugram, India",
  email: "deepakdeepak01533@gmail.com",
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
    title: "From unstructured emails to structured records",
    summary: "How an ID-based Salesforce integration, a two-service EC2 architecture and evaluation-driven extraction turn medical staffing emails into validated CRM records.",
    problem: "Medical locum staffing requests arrive in Salesforce by email, often with important details in PDFs, spreadsheets or images rather than the message body. The challenge was to automate the creation of shifts, job vacancies and related records without assuming a consistent input layout. An additional requirement was traceability: when processing stopped, the team needed to know which email failed, where it failed and why.",
    contribution: "I collaborated with my manager on designing and implementing the inbound email automation pipeline. My work included Java/Spring Boot middleware, Salesforce REST integration, attachment-specific orchestration, Gemini extraction, prompt refinement and Langfuse evaluations against manually verified examples. I also worked on the validation, sanitization and processing-status mechanisms that protect and track CRM record operations.",
    architecture: [
      { title: "Persist the inbound email", detail: "Salesforce Inbound Email Services create an EmailMessage record. A status field tracks its processing lifecycle." },
      { title: "Send a reference, not the contents", detail: "Salesforce sends a small JSON request containing the EmailMessage ID. The primary Spring Boot service retrieves the message body and associated attachments through Salesforce REST APIs." },
      { title: "Orchestrate the extraction request", detail: "The primary EC2 service validates the input, identifies the attachment format, selects business-specific prompts and prepares a JSON request to a dedicated LLM service over private-network HTTP." },
      { title: "Extract with Gemini", detail: "The second EC2 instance handles the Gemini call and returns candidate structured data to the primary service. The primary service sanitizes and validates the result against application requirements." },
      { title: "Apply business rules and update status", detail: "Accepted values are mapped to Salesforce shifts, vacancies or related records. The source EmailMessage records successful processing or a failure with its error code, message and processing phase." },
    ],
    deepDive: {
      sections: [
        {
          id: "id-based-ingestion",
          title: "Why the handoff carries an ID",
          paragraphs: [
            "We deliberately did not forward the full contents of an email from Apex to the middleware. Email bodies can be lengthy, attachments can be large, and Base64 encoding adds overhead. Apex callout size and heap limits make a design that pushes every attachment in a single outbound payload more vulnerable to large inputs.",
            "Instead, the initial request carries the EmailMessage record ID in JSON. The middleware uses that reference to query Salesforce for the message body and attachments through REST APIs. The handoff remains small, and the same record serves as the place to track the outcome of processing.",
            "This introduces additional API calls and a dependency on successful record retrieval, but separates the initial notification from the transfer of bulky source data. It also avoids treating email delivery and successful extraction as the same event.",
          ],
        },
        {
          id: "attachment-processing",
          title: "Format-aware orchestration across two services",
          paragraphs: [
            "We separated the primary Java/Spring Boot middleware (built with Maven) from a dedicated LLM-processing service on a second EC2 instance. The primary service owns the Salesforce integration, input checks, attachment routing and business-specific prompt selection. It constructs a structured JSON request for the LLM service; the internal service-to-service call uses HTTP on a private network.",
            "The prompts are maintained on the primary service. Depending on the source's format and business requirements, it selects the instructions appropriate to the extraction task, rather than relying on a single generic prompt for every document.",
          ],
          points: [
            { title: "Email body", detail: "Retrieve message text alongside its associated attachments so the extraction request can include the relevant source context." },
            { title: "PDF", detail: "Use the direct PDF document-input route available in our Gemini integration at the time, with instructions specific to the PDF-based staffing request." },
            { title: "Excel and images", detail: "Prepare attachment data for Base64 transport through the integration, with handling and instructions specific to the document format." },
            { title: "Dedicated LLM service", detail: "Receive the prepared request, invoke Gemini and return candidate structured data to the primary middleware for subsequent checks." },
          ],
        },
        {
          id: "eval-testing",
          title: "Evaluation-driven prompt refinement",
          paragraphs: [
            "A plausible-looking JSON response is not a reliable extraction. To establish a reference for testing, we prepared manually verified expected JSON for approximately 100 representative emails, including their content and attachments. Each example paired an actual extraction input with the structured result we expected Gemini to produce.",
            "I used Langfuse to run evaluations against that dataset. We compared the candidate responses with the verified reference outputs and used LLM-as-a-judge evaluation to help assess extraction quality. Most examples were handled successfully after two or three rounds of refinement; the remaining failures helped identify which instructions needed improvement.",
          ],
          points: [
            { title: "Build a reference dataset", detail: "Manually determine the correct extracted values from representative source emails before testing the prompt." },
            { title: "Run and compare", detail: "Execute the extraction prompts against the inputs and assess the returned JSON against the expected outputs, including LLM-as-a-judge evaluation." },
            { title: "Analyze failures", detail: "Separate passing cases from failing cases, inspect the difficult examples and adjust instructions to address the observed extraction errors." },
            { title: "Check for regressions", detail: "Re-evaluate the revised prompts across the dataset, including examples that previously passed, rather than optimizing only for the failures." },
          ],
        },
        {
          id: "write-boundary",
          title: "Validation before a CRM write",
          paragraphs: [
            "The LLM service returns candidate data, not a decision about which Salesforce operation to execute. Back in the primary middleware, the extracted fields are sanitized, validated and checked against business requirements before they are mapped to the appropriate CRM records.",
            "Offline prompt evaluations help improve consistency across examples. Runtime checks are a different control: they protect each individual request even when a prompt has performed well in evaluation. This prevents an apparently structured response from being treated as sufficient evidence that a production record should be written.",
          ],
        },
        {
          id: "failure-tracking",
          title: "Record-level failure tracking",
          paragraphs: [
            "The EmailMessage record is more than the source of the input. It also provides an operational view of the request. On successful completion, the processing status is updated. When the workflow encounters an error, the implementation records the error code, error message and failing step or phase against that email.",
            "This makes it possible to investigate whether a problem arose while retrieving the input, processing it through the LLM integration or applying backend rules. The team can locate the affected email and diagnose the failure without having to infer its outcome from the presence or absence of a shift record.",
          ],
        },
      ],
      example: {
        description: "A synthetic staffing request using the simplified schema in my public engineering lab. In the real integration, Salesforce sends a reference to the EmailMessage, and the middleware fetches the original data. The example below illustrates the extraction and validation boundary; it is not a client email or the actual Salesforce object schema.",
        input: "Subject: Staffing request\nDate: 2027-01-12\nShift: Morning\nSpecialty: General medicine",
        candidate: '{\n  "date": "2027-01-12",\n  "shift": "Morning",\n  "specialty": "General medicine"\n}',
        outcome: "The candidate has a valid date and allowed shift type. The lab reports readiness for a simulated write. In production, successful processing is recorded against the source EmailMessage.",
        blockedOutcome: "A missing date or unknown shift type blocks the lab's simulated write. In production, failure information is associated with the email and the phase that encountered the error.",
      },
      lessons: [
        { title: "Keep platform constraints at the boundary", detail: "An ID-based handoff avoids coupling the initiating Apex call to the size of the original documents." },
        { title: "Build an evaluation loop around difficult cases", detail: "Verified reference examples and regression checks are more useful than judging a prompt by a few convincing responses." },
        { title: "Make failure a visible outcome", detail: "A traceable source record helps the team understand not only what the automation processed, but what it could not process." },
      ],
      references: [
        { title: "Salesforce Apex governor limits", url: "https://developer.salesforce.com/docs/platform/apex-dev/references/apex-dev/apex-gov-limits.html" },
        { title: "Langfuse datasets and experiments", url: "https://langfuse.com/docs/evaluation/experiments/datasets" },
        { title: "Langfuse LLM-as-a-judge evaluation", url: "https://langfuse.com/docs/evaluation/evaluation-methods/llm-as-a-judge" },
      ],
    },
    decisions: [
      { title: "Transfer a reference instead of a large payload", detail: "An extra REST retrieval step gives the middleware responsibility for reading source data and reduces the size of the initial Apex request. It trades additional API calls for a less payload-sensitive handoff." },
      { title: "Separate orchestration from model execution", detail: "The two-EC2 design makes the primary service responsible for Salesforce and business logic and the LLM service responsible for model calls. The independent service boundary also introduces a network hop and another possible failure point." },
      { title: "Use targeted prompts rather than one universal instruction", detail: "Format- and business-specific instructions address the variations in source documents, but changes need to be checked against the broader dataset to avoid regressions." },
      { title: "Keep extraction separate from execution", detail: "Gemini proposes structured values; backend validation and business rules determine whether those values can affect Salesforce." },
    ],
    validation: "The implementation combines evaluation against approximately 100 manually verified examples with runtime input and output validation, sanitization and EmailMessage-level status tracking. The workflow automates suitable staffing requests while keeping the model out of the CRM write decision. I do not publish client emails, internal schemas or unverified accuracy and throughput metrics. The public lab is deterministic and performs no external writes.",
    stack: ["Java", "Spring Boot", "Maven", "AWS EC2", "Gemini", "Langfuse", "Salesforce", "REST APIs"],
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
