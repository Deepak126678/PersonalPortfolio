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
    title: "From hospital emails to Salesforce vacancies",
    summary: "The email says “evenings only.” The spreadsheet lists every shift. Here’s how we used Gemini to pick the right shifts and draft a locum vacancy for recruiter review.",
    problem: "Before automation, an agency employee opened each hospital email, read the attached schedule and searched Salesforce for an existing vacancy. They copied the specialty, dates and times into the right job, added the shifts and published the vacancy so clinicians could apply. A revised schedule meant comparing the new request with what was already in Salesforce. A single change could be easy to miss in a workbook full of unchanged rows.",
    contribution: "I worked directly with the client to map that process and designed the JSON schema with my team. I built components for document parsing, prompt assembly and Salesforce integration, and ran Langfuse experiments to refine the extraction prompts. We deployed the existing Java 8 integration and the new Java 17 AI gateway on two separate Amazon EC2 instances.",
    architecture: [
      { title: "A hospital needs cover", detail: "The hospital asks for a general medicine locum. The dates are in an attached schedule. Salesforce stores the email and passes its ID to the agency’s integration." },
      { title: "Read the schedule", detail: "On the first EC2 instance, Java 8 retrieves the message and file. Apache POI preserves the rows and headings. The integration sends the prepared input to the AI gateway over HTTP." },
      { title: "Connect each shift to its date", detail: "On the second EC2 instance, the Java 17 gateway pairs spreadsheet instructions with a JSON schema. Gemini extracts the shifts and the gateway returns structured data to instance 1." },
      { title: "Check both shifts", detail: "Back on instance 1, Java checks the required dates, resolves the hospital account and looks for matching records before choosing which entries to create or update." },
      { title: "Save one vacancy", detail: "The integration saves a Salesforce draft with two linked shifts. It checks each save result before marking the email processed. Clinicians cannot apply yet." },
      { title: "The agency makes the call", detail: "Automation stops here. A reviewer checks the dates and shifts against the hospital’s schedule, corrects any errors and decides whether to publish the job for clinicians to apply." },
    ],
    deepDive: {
      sections: [
        {
          id: "requirements",
          title: "How a vacancy relates to its shifts",
          paragraphs: [
            "The first design question was what counted as one job. If the hospital needs the same role on two dates, creating a vacancy for every spreadsheet row could turn one request into two job listings. Putting both dates in a free-text description would make the shifts harder to update individually.",
            "We agreed on the distinction between vacancy details and individual shifts with the client. My team and I captured it in a JSON schema before tuning the prompts. In this example, the specialty belongs to the vacancy. Each date and time belongs to a separate shift linked to it.",
          ],
        },
        {
          id: "why-ai",
          title: "Why use AI to read a shift schedule?",
          paragraphs: [
            "A spreadsheet reader can tell us that a cell contains 13 January. It takes more context to recognize that a heading applies to several rows, or that “evening cover only” in the email narrows the request in the attachment.",
            "We used Gemini to interpret those relationships across different layouts and wording. We kept the predictable work in Java, including reading files, checking required fields, matching records and saving changes. A new shift should never be created just because a model returned valid JSON.",
          ],
        },
        {
          id: "model-selection",
          title: "Why we chose Gemini 3.1 Pro",
          paragraphs: [
            "Gemini was the most cost-effective fit for the mix of emails, PDFs and spreadsheets we needed to process. We could send a PDF alongside the email text and use the same model for spreadsheet rows prepared by Java. The commercial decision came down to what it cost to produce a usable vacancy draft, including the work involved in correcting it.",
            "The agency handled a modest volume of requests. One email could contain several shifts, so a single interpretation error could affect an entire vacancy. At that volume, spending more on reasoning per request made sense if it meant fewer corrections for the reviewer.",
          ],
          points: [
            { title: "Primary model · Gemini 3.1 Pro Preview", detail: "We chose Pro for requests where the email changes the meaning of an attachment. Suppose a hospital sends the full weekly schedule but asks for “evenings only”. The model has to identify which rows qualify and keep each date attached to the right shift." },
            { title: "Fallback · Gemini 3.1 Flash-Lite Preview", detail: "If the primary generation call throws an exception, the gateway retries the same request once with Flash-Lite. We chose a lightweight model to give the agency a second chance at receiving a draft without adding a long retry sequence. If both calls fail, the workflow reports the failure." },
            { title: "Where fallback stops helping", detail: "A response with two dates swapped can look like a successful model call. It never triggers the retry. We used Langfuse to find these errors during prompt development and kept agency review before publication." },
          ],
        },
        {
          id: "prompt-context",
          title: "Prompt engineering for shift extraction",
          paragraphs: [
            "The first question was how to tell Gemini which shifts belong in the answer. In the opening example, extracting every row would produce accurate dates and the wrong vacancy. The instruction needs to account for the request in the email as well as the contents of the attachment.",
            "We split the instructions into templates. The gateway chooses a general template or a spreadsheet-specific one and pairs it with the corresponding JSON schema. That lets us revise a rule for reading a table without adding spreadsheet instructions to every plain-text email.",
          ],
          points: [
            { title: "An illustrative instruction", detail: "Read the email for restrictions on which shifts the hospital needs. Apply those restrictions to the schedule. Keep each selected shift with its own date and time." },
            { title: "A regression test for this rule", detail: "An illustrative pair of test cases uses the same spreadsheet twice. Ask for evening cover in one email and all shifts in the other. The expected JSON changes even though the attachment is identical." },
          ],
        },
        {
          id: "context-engineering",
          title: "Context engineering for each request",
          paragraphs: [
            "Prompt engineering defined the task. Context engineering determined what information the model could use to complete it. For the evening request, the email supplies the restriction, the worksheet supplies the dates and the Salesforce options supply the vocabulary.",
          ],
          points: [
            { title: "Preserve the source", detail: "The Java 8 integration reads spreadsheet rows, worksheet labels and Word tables with Apache POI. A PDF can travel with the email text as a document. A heading that disappears during conversion can change the meaning of every row below it." },
            { title: "Supply the available choices", detail: "The Java 17 gateway fills the selected template with the email text, attachment context and relevant Salesforce picklist values. This gives the model the terms available for this request." },
            { title: "Keep related records together", detail: "The gateway includes the expected output schema. When a workbook covers several hospitals, the grouped structure keeps each hospital with its own vacancies and shifts." },
          ],
        },
        {
          id: "controlled-values",
          title: "Keeping Salesforce terminology consistent",
          paragraphs: [
            "A hospital might write “AM cover”, “morning duty” or “early shift”. If the model copied each phrase into a category field, equivalent requests could end up under different labels. A recruiter filtering for morning shifts could miss a suitable vacancy.",
            "We used two ways to describe the allowed values. For fields with a fixed set of choices, the JSON schema lists them in an enum. For configurable fields such as specialty and shift type, the gateway includes the agency’s current Salesforce picklist options in the prompt.",
            "For example, suppose the options are Morning, Evening and Night. Given “AM cover, 08:00–12:00”, the instruction asks Gemini to use the surrounding times to choose Morning and return that exact label. The model should never invent a fourth option called AM cover.",
            "Choosing a permitted label and choosing the right label are separate problems. “Early shift” without a time can be ambiguous. Even a valid option needs to be checked against the original request.",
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
            "For our fictional schedule, Gemini could return an evening shift on 12 January and a morning shift on 13 January. Both dates and both shift types are present. A schema check passes, but the reference JSON exposes the swap. This is the kind of mistake we wanted the evaluation to catch.",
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
            "The two services have different reasons to change. Here is how the code keeps a new spreadsheet layout, a model change and a Salesforce rule from affecting the same set of classes.",
          ],
          points: [
            { title: "Pipeline and orchestrator", detail: "The orchestrator runs preparation, extraction, validation and persistence in sequence. Each step works with a shared request context. A validation failure stops the pipeline before it writes business records." },
            { title: "Gateway", detail: "The integration sends an extraction request to one API. The gateway owns the Gemini client and translates its response, so the Salesforce workflow does not have to understand the model SDK." },
            { title: "Factory", detail: "A factory creates the workflow and connects its steps to the services they need. The caller can start a workflow without constructing the model client, validators and Salesforce services itself." },
            { title: "Builder", detail: "The gateway uses a builder to package the rendered instructions, matching output schema and supported attachments. The model client receives a complete request without needing to know how a spreadsheet differs from an email." },
          ],
        },
        {
          id: "record-validation",
          title: "What stops a Salesforce write?",
          paragraphs: [
            "Select “Missing date” in the walkthrough. The morning row has a date, but the evening row is blank. The response can still be valid JSON. Here is what happens before the agency sees a draft.",
          ],
          points: [
            { title: "1. Read the response", detail: "The gateway parses the response as JSON and rejects a null result. The integration maps the data into Java objects. An unreadable response fails here, before record matching." },
            { title: "2. Check the vacancy and every shift", detail: "Java requires at least one vacancy, its details, a specialty and at least one shift. Each shift must be present and have both a start date and an end date. The check looks for missing values. A date from the wrong row can still pass." },
            { title: "3. Report the exact field", detail: "The validator records the position of the vacancy and shift together with the missing field. If the second shift has no start date, the workflow stops the entire request before saving either shift. It attempts to mark the source email unprocessed with the reason." },
            { title: "4. Match records and check save results", detail: "Once the required fields are present, the integration looks for matching records and separates inserts from updates. Salesforce can still reject an individual save, so the integration checks each result before marking the email processed." },
          ],
        },
        {
          id: "observability",
          title: "Observability on the Salesforce EmailMessage",
          paragraphs: [
            "When a recruiter asks why a vacancy is missing, the first place to look is the hospital’s original email. We used its Salesforce EmailMessage record to show whether processing succeeded and, when it failed, what went wrong. That gave the agency a way to investigate the request without searching application logs.",
          ],
          points: [
            { title: "Processed means the draft was saved", detail: "After the integration saves the vacancy and its shifts without reported errors, it marks the email Processed and clears the previous error message. The draft still needs a recruiter’s approval before publication." },
            { title: "Unprocessed means the request needs attention", detail: "When a workflow step throws an exception or validation fails, the failure handler updates the source email with the reason. For example, “Shift 2 is missing a start date” tells the reviewer which part of the schedule to check." },
            { title: "A retry can recover", detail: "If the primary model times out and the fallback succeeds, the email can still finish as Processed. That status describes the outcome of the whole request. It does not tell us how many model calls ran or prove that every extracted value was correct." },
          ],
        },
        {
          id: "failure-tracking",
          title: "When only part of a request saves",
          paragraphs: [
            "Suppose Salesforce accepts the vacancy and its first shift, then rejects the second shift. Unlike a missing date caught before saving, this failure can leave records in Salesforce. The integration collects the errors and skips marking the email as processed.",
            "Before retrying, the reviewer needs to reconcile the records already saved with the original email. Replaying the entire request without that check risks duplicating work.",
          ],
        },
        {
          id: "testing",
          title: "How I tested the integration",
          paragraphs: [
            "If a date is missing from a draft, I need to know whether the document reader lost it, the model missed it or Java rejected it. I tested these parts separately so that a failing test would narrow down where to look.",
          ],
          points: [
            { title: "Spreadsheet conversion", detail: "The test creates a small Excel file with columns named Hospital and Shift. After Java converts the sheet to text, the test checks that both headings are still there. Without the headings, the model would see the cell values without knowing what each column means." },
            { title: "PDF handling", detail: "For an email linked to an account with one PDF attached, the test checks that the request still contains one PDF and that the spreadsheet instructions were not selected." },
            { title: "Routing and failure handling", detail: "I replaced the model call with predictable test responses. One test checks that a grouped result keeps each hospital’s entries together while exposing all entries to validation. Another forces an extraction error and checks that the workflow reports it and calls the failure handler." },
          ],
        },
      ],
      example: {
        description: "The lab uses the morning shift from the “Full schedule” scenario. It uses three simplified fields so you can see how a missing date changes the outcome.",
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
        { title: "JSON Schema · Restricting a field to enumerated values", url: "https://json-schema.org/understanding-json-schema/reference/enum" },
        { title: "Google · Gemini API pricing", url: "https://ai.google.dev/gemini-api/docs/pricing" },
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
      { title: "Separate evaluation from observability", detail: "Langfuse helped us decide which prompt to deploy across a dataset. Salesforce helped us investigate what happened to one hospital request after deployment." },
      { title: "Keep publication with the agency", detail: "A required-field check can detect a blank date. It cannot tell whether a valid date is the one the hospital intended. Requiring review adds a step, but gives the agency a chance to correct an error before clinicians see the job." },
      { title: "A separate service adds a network dependency", detail: "We avoided a full Java migration and gained a service other applications could call. In return, we had to handle unavailable services, failed requests and compatibility between independently deployed applications." },
      { title: "Format-specific instructions need broader tests", detail: "A spreadsheet template gives us precise control over row and column interpretation. Maintaining multiple templates also means testing that each input selects the right instructions and schema." },
      { title: "Validate the whole request before saving", detail: "A missing required field holds back otherwise complete entries. That makes corrections more predictable, though it cannot prevent partial failures once Salesforce starts saving records." },
    ],
    validation: "The gateway supplies enums and Salesforce options to guide extraction. In this version, Java runs the structural checks and skips the separate picklist validator. An independent check against the current Salesforce options would catch an invented label before saving. A reviewer still needs to confirm that an allowed label matches the hospital’s intent. The fictional lab demonstrates a stricter allowed-value check using three sample shift types.",
    stack: ["Salesforce", "Amazon EC2", "Java 8", "Java 17", "Spring Boot", "Apache POI", "Gemini", "Langfuse"],
  },
  {
    slug: "enterprise-mcp",
    kind: "mcp",
    category: "Claude · Salesforce",
    title: "Connecting Claude to Salesforce with MCP",
    summary: "A booking confirmed in April can take place in May. Which month should Claude count it in? I worked on Salesforce sign-in and the business context behind questions like this.",
    problem: "“Show me next month’s bookings” sounds precise until two teams ask it. An events coordinator needs the dates guests will arrive. A sales manager may want the dates customers confirmed their bookings. Both can use the same Salesforce records and still expect different answers.",
    contribution: "I worked on Salesforce single sign-on (SSO) and context engineering for a Claude integration using the Model Context Protocol (MCP). My focus was helping users connect to the intended Salesforce organization and making the meaning of business terms clear enough for Claude to interpret their questions.",
    architecture: [
      { title: "Connect in Claude", detail: "A user selects a connector in Claude and follows the sign-in prompts. For a remote MCP connection, Claude communicates with a service outside the conversation. The user can ask a question without pasting a record export into the chat." },
      { title: "Check the account and permissions", detail: "The user checks which Salesforce organization they are signing into and reviews the requested access. A sandbox and a production organization can have similar names and very different records." },
      { title: "State the question in business terms", detail: "In this fictional example, the coordinator asks for confirmed bookings taking place in May. The words “taking place” identify which date matters." },
      { title: "Read the answer with its assumptions", detail: "A useful answer states the date range and the event being counted. That gives the coordinator a way to check whether Claude understood the request." },
    ],
    deepDive: {
      sections: [
        {
          id: "sso", title: "Sign-in and consent",
          paragraphs: [
            "Single sign-on lets a user authenticate with an existing identity. OAuth addresses a separate question. What access may an application exercise on that user’s behalf? A successful sign-in alone tells us little about which records a person can see.",
            "That distinction matters when reading an answer. If a user sees no bookings, the safest description is “No matching bookings were visible to this account.” A claim that the entire organization has no bookings would need stronger evidence.",
          ],
        },
        {
          id: "context-engineering", title: "Business context",
          paragraphs: [
            "The hardest part of the coordinator’s question is deciding what counts. In the venue example, a booking is a confirmed event. The confirmation date records when the customer committed. The event date records when the guests arrive.",
            "I think of context engineering as deciding which of those definitions Claude needs for the question at hand. When the wording leaves two reasonable interpretations, a short clarification can prevent a convincing answer to the wrong question.",
          ],
          points: [
            { title: "Question", detail: "“Which bookings do we have in May?”" },
            { title: "Clarification", detail: "“Do you mean events happening in May or bookings confirmed in May?”" },
            { title: "Answer after clarification", detail: "“One confirmed event takes place in May. The gallery dinner is on 16 May. It was confirmed on 3 April.”" },
          ],
        },
        {
          id: "tokens", title: "Context and token cost",
          paragraphs: [
            "A short definition can help a model choose the right date. It also consumes input tokens. Whether it lowers the total cost depends on the rest of the conversation, including clarifications and retries.",
            "KaggleDBQA studied how database documentation can improve natural-language query accuracy. Spider 2.0 examines the demands of enterprise database tasks. These studies motivate testing the value of context. They do not establish a cost saving for this integration.",
          ],
        },
      ],
      lessons: [
        { title: "Make dates explicit", detail: "Name the date being used in the answer. “Events taking place in May” gives the coordinator more information than “May bookings”." },
        { title: "Make access visible", detail: "State which account or organization the answer covers when that distinction matters. A limited view can change the meaning of a total." },
      ],
      references: [
        { title: "Anthropic · Connecting Claude to other services", url: "https://support.claude.com/en/articles/11176164-use-connectors-to-extend-claude-s-capabilities" },
        { title: "Model Context Protocol · Architecture overview", url: "https://modelcontextprotocol.io/docs/learn/architecture" },
        { title: "RFC 6749 · OAuth 2.0 authorization framework", url: "https://www.rfc-editor.org/rfc/rfc6749" },
        { title: "KaggleDBQA · Database documentation and query accuracy", url: "https://aclanthology.org/2021.acl-long.176/" },
        { title: "Spider 2.0 · Enterprise database workflows", url: "https://arxiv.org/abs/2411.07763" },
      ],
    },
    decisions: [
      { title: "Clarify only when the answer could change", detail: "“Events taking place in May” already specifies the date. Asking again adds friction. “May bookings” is worth clarifying because a different interpretation changes which events appear." },
      { title: "Use the smallest useful example", detail: "One event spanning two months exposes the ambiguity. If confirmation and attendance always fall in the same month, even a mistaken interpretation can appear correct." },
    ],
    validation: "The venue example is fictional. To evaluate the effect of a business definition, I would compare answers with and without that definition, holding the model, account and records constant. I would check the events returned against a reviewed list, then compare total tokens and cost per correct answer across repeated runs. No measured savings are claimed here.",
    stack: ["Claude", "Salesforce", "MCP", "SSO", "OAuth 2.0"],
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
