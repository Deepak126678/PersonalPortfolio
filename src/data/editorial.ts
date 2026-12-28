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
    category: "Claude · Custom MCP connector",
    title: "Connecting Claude to Salesforce with MCP",
    summary: "“Which bookings happen next month?” To answer, Claude needs the right Salesforce org and the right meaning of “booking”. I worked on the sign-in flow and business context behind both decisions.",
    problem: "A venue coordinator asks Claude for next month’s bookings. The team stores bookings as Opportunities. The date a booking was confirmed and the date the event takes place are both valid filters. A query can run successfully against the wrong date, or even the wrong organization, and still give the coordinator a plausible answer.",
    contribution: "My work on this custom Model Context Protocol (MCP) connector focused on Salesforce single sign-on (SSO) and context engineering. I worked on the sign-in path that links a Salesforce organization to the connector and on the vocabulary and field descriptions that help Claude interpret a team’s questions.",
    architecture: [
      { title: "Add the remote connector in Claude", detail: "In Claude’s connector settings, the user adds the remote MCP server URL. When Claude requests access, the browser opens the connector dashboard. The user can choose a saved connection or add a Salesforce organization during this flow." },
      { title: "Connect the intended Salesforce org", detail: "The user picks a production, sandbox or custom Salesforce login domain, then signs in and approves access. The dashboard keeps the connection available for later use. An existing connection skips this step." },
      { title: "Choose “Use for Claude”", detail: "The user selects one connection for Claude. The authorization service associates that choice with the pending request and redirects the browser back to Claude. Switching the active connection replaces the previous grant while keeping the saved connection." },
      { title: "Run a tool in conversation", detail: "Claude calls the remote Python FastMCP server. The tool asks the TypeScript authorization service to resolve the connector token to the active Salesforce connection. This keeps the Salesforce access token on the server side. Claude receives the tool result." },
    ],
    deepDive: {
      sections: [
        {
          id: "sso", title: "Salesforce sign-in",
          paragraphs: [
            "The dashboard handles two separate approvals. Salesforce lets the connector access an organization. The user then lets Claude use a particular saved connection. That distinction matters when someone works in both a sandbox and production.",
          ],
          points: [
            { title: "Organization setup", detail: "An administrator installs the packaged Salesforce External Client App for the organization. Individual users can then sign in with Salesforce and authorize access without creating an app for each user." },
            { title: "OAuth and PKCE", detail: "The sign-in flow sends a challenge with the authorization request. The server supplies the matching verifier when it exchanges the returned code. The connection flow also checks for a different organization so a user can reconnect with the intended account." },
            { title: "Revocation and recovery", detail: "Revoke Claude Access removes the connector grant. A subsequent tool call needs a new authorization. If the underlying Salesforce login expires and cannot be refreshed, the user reconnects that organization from the dashboard." },
            { title: "Concurrent refreshes", detail: "Several tool calls can discover an expired token at once. A PostgreSQL advisory lock coordinates token refresh for the connection so concurrent requests do not race to rotate the same refresh token." },
          ],
        },
        {
          id: "context-engineering", title: "Context engineering",
          paragraphs: [
            "I wanted Claude to be able to answer three questions in order. What does this user mean? Which object represents it? Which field answers the question? The connector exposes that information through separate tools so Claude can inspect one object at a time.",
            "The demo catalog contains 28 object definition files and 233 field entries, each with a description. Those counts describe the available configuration. A field lookup returns the permitted entries for the requested object.",
          ],
          points: [
            { title: "Profile vocabulary", detail: "In the fictional venue example, the term “booking” points the events team to Opportunity. A different team can use a different vocabulary for the same underlying object." },
            { title: "Object discovery", detail: "The catalog explains what each object represents in the workflow. That gives Claude evidence for selecting Opportunity before it tries to query an invented Booking__c object." },
            { title: "Field selection", detail: "CloseDate and Event_Date__c are both dates. Explaining what happens on each date lets Claude distinguish bookings confirmed next month from events taking place next month." },
          ],
        },
        {
          id: "query", title: "From a question to SOQL",
          paragraphs: [
            "Take a fictional booking for a gallery dinner. The team confirmed it on 3 April for an event on 16 May. It is now April. The coordinator wants events taking place in May. Here is one possible trace through the connector.",
          ],
          points: [
            { title: "1 · Resolve “booking”", detail: "Claude can call setup_user_context for the user’s vocabulary and list_salesforce_objects for the catalog. In this example, both point to Opportunity. The team’s name for a record does not have to match its API name." },
            { title: "2 · Distinguish the dates", detail: "get_object_fields returns the permitted field descriptions. CloseDate records when the team confirmed the booking. Event_Date__c records when guests arrive. Filtering CloseDate for May would silently drop the dinner." },
            { title: "3 · Pass arguments to query_records", detail: "Claude supplies the object, selected fields and filter. The connector checks the fields and filter against the applicable policy, constructs the Salesforce Object Query Language (SOQL) statement and sends it to the Salesforce REST API." },
            { title: "4 · Answer in the team’s language", detail: "The dinner appears in the results because the event is in May. Claude can tell the coordinator “Gallery dinner is scheduled for 16 May.” If the question were about bookings confirmed in May, excluding the same record would be correct." },
          ],
        },
        {
          id: "tools", title: "Choosing a Salesforce tool",
          paragraphs: [
            "Claude can discover the available tools and their input schemas through MCP. The shape of the question determines which Salesforce operation makes sense.",
          ],
          points: [
            { title: "“How many events do we have per venue?”", detail: "aggregate_query groups and counts in Salesforce. Claude can work with totals without reading every booking into the conversation." },
            { title: "“Where does this name appear?”", detail: "search_all uses Salesforce Object Search Language (SOSL) to search across objects when the user doesn’t know where a record lives." },
            { title: "“Run our existing bookings report.”", detail: "get_salesforce_report runs a saved report through the Analytics API, preserving the report author’s filters and grouping." },
            { title: "“Update the booking.”", detail: "The record tool supports insert, update and upsert subject to access checks. The server rejects delete requests. This boundary still applies if Claude requests the operation directly." },
          ],
        },
        {
          id: "governance", title: "Access and fallback",
          paragraphs: [
            "A vocabulary entry can help Claude find an object. It cannot grant permission to read it. The connector applies the configured object restrictions and filters field discovery for the profile. Salesforce enforces the signed-in user’s access when the request runs.",
            "A missing definition and a profile with no readable fields require different behavior. A missing definition can trigger a live metadata lookup. An explicit empty set of readable fields stays empty. Otherwise a fallback intended to improve availability could undo the filtering decision.",
            "For team connections, the dashboard also lets the owner limit sharing to a company domain or selected people. Sharing determines who can use a connection. The Salesforce identity behind the selected connection determines which records the API can return.",
            "The checked-in vocabulary belongs to one demo organization. Other organizations use live discovery so Claude cannot silently inherit another organization’s interpretation of a field.",
          ],
        },
        {
          id: "hosted-mcp", title: "Why a custom connector?",
          paragraphs: [
            "Salesforce’s hosted MCP server already gives agents a way to discover relevant skills. Its Context Cards assemble metadata about objects, fields, picklists, validation rules and automation. That is a useful starting point when the configuration captures how people work.",
            "The gap appears when a convention lives in a team’s vocabulary. An administrator may know that the events team calls an Opportunity a booking, yet neither the object label nor its description says so. The custom connector gives us a place to record that convention for a particular profile and return it during discovery.",
            "If Salesforce already describes the convention clearly, duplicating it creates another definition to maintain. I would reserve the extra configuration for meanings Claude cannot reliably recover from the available metadata.",
          ],
        },
        {
          id: "tokens", title: "Where tokens go",
          paragraphs: [
            "A useful description costs input tokens every time it enters the model’s context. It can earn that cost back if it avoids a broad metadata lookup, a failed query or a second attempt. A straightforward question about a well-named field may see little benefit.",
            "Consider the dinner example. A short definition of Event_Date__c could prevent a second query. If Claude would already have chosen that field, the same description adds tokens without changing the answer.",
            "A local schema lookup can also avoid a Salesforce API call. That alone says nothing about model cost. If the same text reaches the model, moving the lookup into the connector does not shorten that text.",
          ],
        },
      ],
      lessons: [
        { title: "Test the question that still runs", detail: "Use two records whose confirmation and event dates fall in different months. A test that checks only whether SOQL executes will miss the most interesting failure." },
        { title: "Treat vocabulary as maintained data", detail: "Review descriptions with the people who use the terms when a process changes. An outdated description can confidently steer Claude toward the wrong field." },
        { title: "Ask when the distinction matters", detail: "If someone asks for “next month’s bookings” and both dates are plausible, Claude should ask which date they mean before reporting a total." },
      ],
      references: [
        { title: "Anthropic · Connecting Claude to a remote MCP server", url: "https://support.claude.com/en/articles/11176164-use-connectors-to-extend-claude-s-capabilities" },
        { title: "MCP specification · Tool discovery, inputs and results", url: "https://modelcontextprotocol.io/specification/2025-11-25/server/tools" },
        { title: "Salesforce hosted MCP server and Context Cards", url: "https://developer.salesforce.com/docs/platform/hosted-mcp-servers/references/reference/salesforce-mcp.html" },
        { title: "RFC 7636 · Proof Key for Code Exchange", url: "https://www.rfc-editor.org/rfc/rfc7636" },
        { title: "KaggleDBQA · Database documentation and text-to-SQL accuracy", url: "https://aclanthology.org/2021.acl-long.176/" },
        { title: "Spider 2.0 · Enterprise text-to-SQL workflows", url: "https://arxiv.org/abs/2411.07763" },
      ],
    },
    decisions: [
      { title: "Separate discovery from execution", detail: "Claude can inspect the meaning of a field before requesting records. This adds a tool round trip when the schema is unfamiliar, but also makes it easier to trace a wrong answer back to the field Claude chose." },
      { title: "Evaluate the vocabulary separately", detail: "KaggleDBQA found that database documentation improved accuracy in its text-to-SQL evaluation. Spider 2.0 studies enterprise workflows that require interpreting schemas and documentation. Both motivate testing business context here. Neither measures this connector or its SOQL accuracy." },
      { title: "Compare three configurations", detail: "I would run the same questions against the custom connector with curated context enabled and disabled, then against Salesforce’s hosted MCP with its metadata grounding. The first comparison isolates the effect of the vocabulary and descriptions. The third provides a product baseline." },
    ],
    validation: "This is a proposed benchmark. There is no matched hosted-MCP result to support a percentage saving. I would hold the model version, data snapshot, permissions and cache conditions constant, then repeat both straightforward and ambiguous questions. For each run I would compare the selected fields and returned record IDs with reviewed answers, count tool calls and retries, and record latency, cached and uncached input tokens and output tokens. Total spend divided by correct answers would capture the cost of failed attempts too.",
    stack: ["Claude", "Salesforce", "FastMCP", "TypeScript", "OAuth 2.0", "PKCE", "Python", "SOQL", "PostgreSQL"],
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
