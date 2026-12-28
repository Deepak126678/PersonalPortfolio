import { caseStudies, certifications, learningProjects, profile } from "./editorial";

const mcpStudy = caseStudies[1];
const documentStudy = caseStudies[2];

const answers: Record<string, string> = {
  "mcp": mcpStudy.contribution.replace("My work", "Deepak’s work").replace("I worked", "He worked") + " Users choose a saved Salesforce connection for Claude in the dashboard and can revoke access. Claude supplies tool arguments and the server builds SOQL. The demo organization has curated vocabulary. Other organizations use live metadata. No matched token savings have been measured.",
  "email-ai": "Deepak automated the preparation of locum vacancies and shifts in Salesforce from hospital emails and attachments. An agency employee reviews the Salesforce draft against the hospital request and publishes it before clinicians can apply. The team used tool calling during development to provide date context for terms like today. He worked directly with the client on requirements and designed the JSON schema with his team. The team prepared expected JSON for more than 100 emails. He used an LLM judge in Langfuse to compare extracted JSON with those answers and reran the dataset after prompt changes. Gemini fit the project budget. At a modest email volume, the team prioritized accurate shift details and chose Gemini 3.1 Pro Preview for reasoning across emails and attachments. A failed generation gets one retry with Gemini 3.1 Flash-Lite Preview. Enums and Salesforce picklists guide terminology, while Java checks required fields before saving a draft. The gateway assembles format-specific instructions, relevant email and attachment context, and the JSON schema. The team tracked processing status and failure messages on each Salesforce EmailMessage record. A processed email can still have a draft awaiting human approval. Running the Java 8 integration and Java 17 AI gateway on separate Amazon EC2 instances let the team use newer AI libraries without migrating the Java 8 integration and made the model integration reusable by other applications.",
  "pdf-middleware": documentStudy.contribution.replace(/^I implemented/, "Deepak implemented").replace("I also developed", "He also developed").replace("I worked on", "he worked on"),
  "backend": "Deepak works on Java and Spring Boot middleware, REST and SOAP integrations, PDF processing, Salesforce backend development and AI-assisted automation. His open-source projects explore networking and distributed systems.",
  "trainee-salesforce": "Deepak worked as a Software Trainee at Wakencode Technologies from December 2024 to May 2025, developing Salesforce application logic and automation with Apex, triggers, flows, Visualforce and LWC. He became an Application Developer in June 2025.",
  "certifications": "Deepak lists six Salesforce certifications and the Claude Certified Architect – Foundations credential: " + certifications.join("; ") + ". See LinkedIn for credential details.",
  "education": "Deepak holds a B.Tech in Computer Science from Gurugram University (2020–2024) and a diploma in Robotics and Automation from Shri Vishwakarma Skill University (2019–2020).",
  "github": "Deepak's GitHub includes " + learningProjects.map((project) => project.title).join(", ") + ". Browse " + profile.github + " for the repositories.",
  "skills": "Experience includes Java, Spring Boot, Apex, LWC, Visualforce, SOQL, REST, SOAP, OAuth 2.0, MCP, Gemini, Langfuse, Apache PDFBox and pdf-lib. He studies software architecture and distributed systems.",
  "contact": "Contact Deepak at " + profile.email + " or " + profile.linkedin + ". His GitHub is " + profile.github + ". He is based in Gurugram, India.",
  "overview": profile.name + " is an Application Developer at " + profile.employer + " (June 2025–present), previously a Software Trainee (December 2024–May 2025). His portfolio focuses on enterprise integration, backend engineering, document generation and AI-assisted automation.",
};

export function answerFor(id: string) {
  return answers[id] ?? answers.overview;
}

export const verifiedFacts = Object.values(answers).join("\n");
