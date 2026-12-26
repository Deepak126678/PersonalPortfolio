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
}

export const caseStudies: CaseStudy[] = [
  {
    slug: "email-intelligence",
    kind: "email",
    category: "Enterprise AI",
    title: "From unstructured emails to structured records",
    summary: "A closer look at attachment routing, extraction, evaluation and reliable data integration.",
    problem: "Medical staffing requests arrive by email, often with information scattered across the body and different kinds of attachments. Turning these into consistently structured shifts, vacancies and related CRM records requires more than a single extraction prompt.",
    contribution: "I collaborated with my manager on the design and implementation of an inbound email automation pipeline. My work included Java middleware, routing attachments by type, integrating Gemini for structured extraction, prompt refinement, Langfuse evaluation and validation before records are written to Salesforce.",
    architecture: [
      { title: "Inbound email", detail: "Salesforce Inbound Email Services receive emails and attachments." },
      { title: "Attachment routing", detail: "Java/Spring Boot middleware identifies content and routes it to a suitable processing method." },
      { title: "AI extraction", detail: "Gemini and structured prompts extract candidate fields from the parsed content." },
      { title: "Validation", detail: "Sanitization and business-rule checks guard the write boundary." },
      { title: "CRM records", detail: "Validated fields map to shifts, job vacancies and related Salesforce objects." },
    ],
    decisions: [
      { title: "Route by content type", detail: "Different attachment types need different parsing approaches; separating routing from extraction keeps the processing path explicit." },
      { title: "Treat model output as untrusted", detail: "Structured extraction is not enough. Data must pass field validation, sanitization and business rules before it can affect production records." },
      { title: "Evaluate prompts rather than assume consistency", detail: "Langfuse evaluation across prompt variants and document samples supports comparison of output quality over time." },
    ],
    validation: "Prompt evaluation, field validation and sanitization were part of the implementation. The examples here are illustrative; no client data, live telemetry or unverified accuracy figures are published.",
    stack: ["Java", "Spring Boot", "Gemini", "Langfuse", "Salesforce", "REST APIs"],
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
