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
    title: "From unstructured emails to structured records",
    summary: "I helped automate the work of reading shift requests, checking attachments and entering records in Salesforce. We used Langfuse to compare Gemini’s extractions with manually verified answers and refine the prompt we put into production.",
    problem: "Before automation, someone had to read each email, open its attachments, match dates and times to the right account, then search Salesforce to decide whether to create a record or update one. A short message like “Please use the revised dates in the attachment” could mean checking an entire workbook. Copying the right date into the wrong record was easy, and both dates could look perfectly reasonable.",
    contribution: "I worked with my manager on the design and implementation. I built Java components for document parsing, extraction and Salesforce updates. I also ran prompt evaluations in Langfuse, investigated mismatches against verified examples and refined the instructions we used in the application.",
    architecture: [
      { title: "Receive the email in Salesforce", detail: "Salesforce stores the inbound message and passes its record ID to the Java service. The service retrieves the body and attachments through the Salesforce API. This adds a retrieval step, but keeps large files out of the initial request and gives the workflow a source record for tracking progress." },
      { title: "Prepare the request in Java", detail: "The integration service reads Word files and spreadsheets, gathers the allowed Salesforce values and chooses whether the response should contain one set of entries or several account groups." },
      { title: "Extract the fields in a separate AI service", detail: "The AI gateway combines the prompt we refined in Langfuse with the email, supported attachments, allowed values and expected JSON structure. It calls Gemini and returns candidate records. The gateway has no role in choosing which Salesforce records to change." },
      { title: "Check and save the records", detail: "The Java workflow checks required fields and allowed values, looks up existing records and separates inserts from updates. It checks the individual save results before marking the source email as processed." },
    ],
    deepDive: {
      sections: [
        {
          id: "why-ai",
          title: "Why we used AI",
          paragraphs: [
            "Consider a fictional event booking. One sender writes “We need morning cover on 12 January.” Another sends a workbook with the date in a column heading and the word “Morning” beside a venue. A third writes “Move the afternoon booking to the 13th, leave the morning as agreed.”",
            "A spreadsheet reader can recover cells, and a date parser can find the 13th. The harder question is which booking changed. A fixed template would need a new rule for each layout and phrasing. We used Gemini to interpret the relationship between the words, rows and headings.",
            "For a complete request, the workflow can carry those values through to Salesforce without someone retyping each row. People still need to investigate missing information, ambiguous matches and rejected saves. A request that passes every field check can also contain a misread date. That risk shaped how we evaluated the prompt.",
          ],
        },
        {
          id: "prompt-context",
          title: "Designing the extraction prompt",
          paragraphs: [
            "I separated three questions in the extraction request. What does the source say? Which values does Salesforce accept? How should the answer be organized so Java can read it? The email and attachments supply the evidence, the configured options constrain categories, and a JSON schema describes the expected fields and groups.",
            "Take “Please add a morning shift.” We know the shift type, but the date is missing. A simplified instruction for this example would be “Use the supplied shift options. Leave the date empty if the request gives no date.” An empty date is useful because the validator can flag it. A guessed date might pass.",
          ],
        },
        {
          id: "eval-testing",
          title: "How Langfuse shaped the final prompt",
          paragraphs: [
            "A prompt could produce clean JSON on every run and still attach an afternoon shift to the wrong day. We needed a way to compare its answers with what a person had actually read in the source. That was the purpose of our Langfuse experiments.",
          ],
          points: [
            { title: "Build a reference set", detail: "We manually checked roughly 100 representative emails and their attachments. For each input, we prepared the JSON we expected to see. This gave us a consistent baseline for comparing prompt versions." },
            { title: "Run a candidate prompt", detail: "I ran the extraction against those examples in Langfuse and compared Gemini’s responses with the verified answers. We also used an LLM as a judge to help assess differences. I reviewed mismatches against the source to understand what the prompt had missed." },
            { title: "Turn mistakes into clearer instructions", detail: "For example, imagine a table with both an original date and a revised date. Returning the original date gives valid JSON and the wrong booking. I would check which column the model used, clarify when a revision takes priority and test the change on a case where the original date should remain." },
            { title: "Retest and select the prompt", detail: "I reran the revised instructions across the reference set, including examples that had passed before. That exposed changes that helped one layout but hurt another. We used the prompt selected through those comparisons as the final instruction template in the AI service." },
          ],
        },
        {
          id: "attachment-processing",
          title: "Keeping rows intact",
          paragraphs: [
            "A comma in a spreadsheet cell can change the meaning of a row. For example, exporting “Hall A, East Wing” as plain text between commas would turn one location into two columns.",
            "I used Apache POI to read workbooks and convert rows to CSV text. The converter quotes cells that contain commas, quotes or line breaks and labels each sheet when a workbook has several tabs. For Word documents, I included table cells as well as paragraphs so the model could read details buried in a table.",
          ],
        },
        {
          id: "grouped-input",
          title: "One file, several accounts",
          paragraphs: [
            "Imagine two event venues requesting the same morning slot. If the workflow kept only the dates and shift types, the entries would look identical. It would lose the information needed to route each one.",
            "I kept two views of the extraction. The original groups preserve the account names for Salesforce lookups. A combined list lets the same validators check every entry across groups. This kept the validation rules consistent for ordinary emails and spreadsheets.",
            "An empty set of groups or a group without a name stops extraction. If a name is present but the lookup cannot resolve it, the workflow raises an error at the point of lookup.",
          ],
        },
        {
          id: "write-boundary",
          title: "When one entry is incomplete",
          paragraphs: [
            "Consider a request with three entries. The model returns readable JSON for all three, but the last entry has no end date. Saving the first two would leave the email only partly processed.",
            "I separated the checks into two validators. One checks the structure and required fields, including start and end dates. The other compares extracted values with the options configured in Salesforce. Each issue identifies the affected field so the failure can be traced to a specific entry.",
            "The workflow checks the validation report before starting any business record writes. A single validation error holds back the whole request, including entries that passed.",
          ],
        },
        {
          id: "failure-tracking",
          title: "Revisions and partial saves",
          paragraphs: [
            "A revised email can contain both new and existing entries. I used Salesforce lookups to identify matches, then grouped related entries into separate batches for inserts and updates.",
            "Suppose Salesforce accepts two of three entries. The integration counts successful inserts and updates separately, collects individual errors and skips marking the email as processed when the save results contain errors. The first two changes can still be in Salesforce.",
          ],
          points: [
            { title: "Before a write", detail: "If extraction throws an exception or validation fails, the failure handler tries to flag the source email as unprocessed and record the reason. The field path helps locate a missing value in a long list." },
            { title: "After a partial save", detail: "I would compare the saved records with the source request, identify the rejected entry and correct it before retrying. The workflow does not automatically undo successful writes." },
          ],
        },
        {
          id: "testing",
          title: "How I tested the workflow",
          paragraphs: [
            "In Langfuse I wanted to see how Gemini interpreted a request. In Java tests I needed predictable responses, so I used test doubles to exercise the workflow with known results and simulated failures.",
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
        { title: "Test meaning as well as format", detail: "A date can be valid and belong to the wrong row. Comparing the extraction with a verified answer in Langfuse helped us find errors a field validator would accept." },
        { title: "Preserve context during conversion", detail: "A sheet name or a blank cell between values can explain which details belong together." },
        { title: "Make errors specific", detail: "A message that points to the missing end date in entry three gives someone a concrete place to start." },
      ],
    },
    decisions: [
      { title: "Separate the AI gateway from the Salesforce workflow", detail: "We could revise the prompt and response handling in one service while keeping record lookups and writes in the other. The cost was an extra network call and another place where processing could fail." },
      { title: "Keep the write decision in Java", detail: "The model interprets varied wording. Java applies the same checks to every response, so a prompt change cannot silently relax a required field." },
      { title: "Validate the request as a unit", detail: "This avoids saving a subset when a field is missing. The trade-off is that complete entries also have to wait for the correction." },
    ],
    validation: "Langfuse helped us choose the instructions before deployment. Java tests checked how the software handled responses. Runtime validation checked each incoming request. The fictional lab below demonstrates the last step and makes no live model calls or Salesforce writes.",
    stack: ["Salesforce", "Java", "Spring Boot", "Apache POI", "Gemini", "Langfuse"],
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
