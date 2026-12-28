import { caseStudies, certifications, learningProjects, profile } from "./editorial";

const mcpStudy = caseStudies[1];
const documentStudy = caseStudies[2];

const answers: Record<string, string> = {
  "mcp": mcpStudy.contribution.replace(/^I contributed/, "Deepak contributed").replace("I developed", "He developed") + " The public case study describes the conceptual architecture; it does not expose client configuration or credentials.",
  "email-ai": "Deepak worked with his manager to automate reading email requests and entering shifts in Salesforce. He built Java components for document parsing, extraction and record updates. He used Langfuse to compare Gemini outputs with manually verified answers, review errors and retest prompt revisions. The team used the selected prompt in the AI gateway. Java checks required fields and allowed values before writing to Salesforce. The portfolio does not report an extraction accuracy figure.",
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
