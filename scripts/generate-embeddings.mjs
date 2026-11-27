import fs from "node:fs";
import path from "node:path";
import { pipeline, env } from "@huggingface/transformers";

env.cacheDir = path.join(process.cwd(), ".hf-cache");

const CHUNKS = [
  {
    id: "mcp",
    queries: [
      "Tell me about his Custom Salesforce MCP Server project",
      "What Model Context Protocol MCP work did he build from scratch for clients",
      "How do AI agents connect to Salesforce using his MCP server",
    ],
    answer:
      "At Wakencode Technologies, Deepak architected and deployed a **Custom Salesforce MCP (Model Context Protocol) Server** from scratch for enterprise clients—giving AI agents structured, guardrail-enforced tool access to Salesforce CRM data and workflows.",
  },
  {
    id: "email-ai",
    queries: [
      "What healthcare or medical locum projects did he build",
      "How did he achieve greater than 90 percent AI accuracy with prompt monitoring and evals",
      "Tell me about his LangChain4j Spring Boot email and attachment automation pipeline",
    ],
    answer:
      "Deepak built an end-to-end **AI Shift-Email Automation Engine** for a medical locum ATS client using **Java, Spring Boot, and LangChain4j**. It processes hospital/agency emails and all attachment formats into automated Salesforce logic while maintaining **>90% accuracy** via prompt monitoring and evaluation testing.",
  },
  {
    id: "pdf-middleware",
    queries: [
      "Tell me about his automated PDF generation microservice",
      "How did he integrate Visualforce LWC and Java middleware for PDFs",
    ],
    answer:
      "Deepak engineered a server-hosted **Java Automated PDF Generation Microservice** integrated with Salesforce **Visualforce (VF), Lightning Web Components (LWC)**, and middleware REST APIs to dynamically generate multi-scenario documents.",
  },
  {
    id: "backend",
    queries: [
      "What is his backend engineering experience in Java Spring Boot and Python",
      "What server side APIs and distributed systems has he built",
    ],
    answer:
      "On the backend, Deepak works primarily with **Java, Spring Boot, and Python**. In production he deployed Spring Boot + LangChain4j AI services and a Java PDF microservice; in open source he builds **distributed-booking-platform** (concurrency, caching, async workers) and **networking-for-system-design** in Python.",
  },
  {
    id: "trainee-salesforce",
    queries: [
      "What did he build in his first 6 months as a Software Trainee",
      "What Salesforce Apex Triggers Flows LWC and Visualforce experience does he have",
    ],
    answer:
      "During his first 6 months as a **Software Trainee** at Wakencode Technologies (Dec 2024 – May 2025), Deepak built core Salesforce customizations using **Apex, Triggers, Flows, Visualforce, and Lightning Web Components (LWC)**—before advancing to **Application Developer** (June 2025 – Present).",
  },
  {
    id: "certifications",
    queries: [
      "What certifications does Deepak have",
      "Is he Salesforce Agentforce Specialist and Claude Certified Architect",
    ],
    answer:
      "Deepak holds **5 certifications**: **Salesforce Certified Agentforce Specialist**, **Claude Certified Architect**, **Accenture North America Data Analytics & Visualization Job Simulation**, **Tableau Training**, and **Cloud Computing**.",
  },
  {
    id: "education",
    queries: [
      "Where did he study and what is his college degree and education",
      "Tell me about his BTech in Gurugram University and Robotics diploma",
    ],
    answer:
      "Deepak holds a **B.Tech in Computer Science (AI Specialization)** from **Gurugram University (2020–2024)** and a **1-year Diploma in Robotics and Automation** from **Shri Vishwakarma Skill University (2019–2020)**.",
  },
  {
    id: "github",
    queries: [
      "What open source projects and repositories are on his GitHub",
      "Tell me about his ai-agent-architecture-notes distributed-booking-platform and DSA repos",
    ],
    answer:
      "On GitHub (`github.com/Deepak126678`), Deepak maintains **ai-agent-architecture-notes** (Agentforce & Einstein Trust Layer patterns), **distributed-booking-platform** (Python distributed backend), **networking-for-system-design**, and **DSA** (Java).",
  },
  {
    id: "skills",
    queries: [
      "What is Deepak's tech stack and technical skills",
      "What programming languages AI frameworks and tools does he know",
    ],
    answer:
      "Deepak's stack spans **AI & Agents** (LangChain4j, Custom MCP, Prompt Engineering, Context Management, Evals, Agentforce), **Backend** (Java, Spring Boot, Python, Microservices), **Salesforce** (Apex, Triggers, Flows, LWC, VF), and **Systems/Cloud** (Distributed Systems, Docker, Tableau).",
  },
  {
    id: "contact",
    queries: [
      "How can I reach or contact Deepak to hire him",
      "What is his email address LinkedIn profile and location",
    ],
    answer:
      "You can reach Deepak at **deepakdeepak01533@gmail.com**, connect on **LinkedIn** (linkedin.com/in/deepak-kumar-thakur), or explore his code on **GitHub** (github.com/Deepak126678). He is based in Gurugram, India.",
  },
  {
    id: "overview",
    queries: [
      "Who is Deepak Kumar Thakur and summarize his experience",
      "Give me an overview of his 2 years at Wakencode Technologies",
    ],
    answer:
      "**Deepak Kumar Thakur** is an **AI & Application Developer** at **Wakencode Technologies** (2 years experience) in Gurugram, India—specializing in **Custom MCP Servers, Java Spring Boot + LangChain4j (>90% eval accuracy), and Salesforce CRM**.",
  },
];

async function main() {
  console.log("Loading Xenova/all-MiniLM-L6-v2 (q8)...");
  const extractor = await pipeline("feature-extraction", "Xenova/all-MiniLM-L6-v2", {
    dtype: "q8",
  });

  const embedded = [];
  for (const chunk of CHUNKS) {
    for (let i = 0; i < chunk.queries.length; i++) {
      const output = await extractor(chunk.queries[i], {
        pooling: "mean",
        normalize: true,
      });
      embedded.push({
        id: chunk.id,
        answer: chunk.answer,
        vector: Array.from(output.data),
      });
    }
    console.log(`Embedded ${chunk.queries.length} exemplars for: ${chunk.id}`);
  }

  const outPath = path.join(process.cwd(), "src", "data", "embeddings.json");
  fs.writeFileSync(outPath, JSON.stringify(embedded));
  console.log(`Saved ${embedded.length} embeddings to ${outPath}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
