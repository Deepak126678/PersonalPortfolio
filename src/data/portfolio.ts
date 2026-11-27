export interface ExperienceItem {
  company: string;
  role: string;
  period: string;
  duration: string;
  location: string;
  summary: string;
  highlights: string[];
  stack: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  category: "Production AI" | "Open Source";
  badge: string;
  tagline: string;
  problem: string;
  architecture: string[];
  impact: string;
  metrics?: string[];
  stack: string[];
  githubUrl?: string;
  featured?: boolean;
  deepDive?: {
    scope: string;
    engineeringHighlights: string[];
  };
}

export interface SkillGroup {
  title: string;
  subtitle: string;
  skills: string[];
}

export interface CertificationItem {
  title: string;
  issuer: string;
  tag: string;
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
  focus: string;
}

export const PORTFOLIO = {
  name: "Deepak Kumar Thakur",
  shortName: "Deepak Thakur",
  role: "AI & Application Developer",
  company: "Wakencode Technologies",
  location: "Gurugram, Haryana, India",
  email: "deepakdeepak01533@gmail.com",
  linkedin: "https://www.linkedin.com/in/deepak-kumar-thakur",
  github: "https://github.com/Deepak126678",
  avatar: "/images/deepak.jpg",
  headline:
    "Building production Agentic AI systems, Custom MCP servers, and Java + Salesforce enterprise backends.",
  subheadline:
    "Application Developer with 2 years of experience bridging LLMs (LangChain4j, Prompt Evals, MCP) with Java Spring Boot microservices and Salesforce CRM.",
  about:
    "I'm a Computer Science graduate specializing in Artificial Intelligence (B.Tech, Gurugram University) with a Diploma in Robotics & Automation. Over the past 2 years at Wakencode Technologies, I've progressed from core Salesforce engineering (Apex, Triggers, LWC, Flows) to architecting production AI systems—including custom Model Context Protocol (MCP) servers, LangChain4j email-intelligence pipelines with >90% evaluation accuracy, and automated document microservices.",
  stats: [
    { label: "Experience", value: "2 Years", detail: "Enterprise AI & Salesforce" },
    { label: "AI Eval Accuracy", value: ">90%", detail: "Production Shift-Email Pipeline" },
    { label: "Core Focus", value: "MCP + Agents", detail: "LangChain4j · Spring Boot · CRM" },
    { label: "Certifications", value: "5+", detail: "Agentforce & Claude Architect" },
  ],
  experiences: [
    {
      company: "Wakencode Technologies",
      role: "Application Developer",
      period: "June 2025 – Present",
      duration: "1 yr 6 mos",
      location: "Gurugram, Haryana, India",
      summary:
        "Architecting and deploying production AI integrations, custom MCP servers, and Java Spring Boot middleware connected to enterprise Salesforce orgs.",
      highlights: [
        "Architected and built a Custom Salesforce MCP (Model Context Protocol) server from scratch and deployed it for enterprise clients, enabling AI agents to securely interact with Salesforce data and business workflows.",
        "Engineered an end-to-end AI Email & Shift-Parsing Solution for a medical locum ATS client using Java, Spring Boot, and LangChain4j—processing hospital/agency emails and all attachment formats into automated Salesforce logic.",
        "Implemented prompt engineering, prompt monitoring, and automated evaluation testing pipelines, maintaining >90% extraction accuracy in production.",
        "Built and hosted a dedicated Java-based Automated PDF Generation service integrated with Salesforce Visualforce, LWC, and middleware APIs for multi-scenario document workflows.",
      ],
      stack: [
        "Java",
        "Spring Boot",
        "LangChain4j",
        "Custom MCP",
        "Prompt Evals",
        "Salesforce",
        "LWC",
        "Visualforce",
      ],
    },
    {
      company: "Wakencode Technologies",
      role: "Software Trainee",
      period: "December 2024 – May 2025",
      duration: "6 mos",
      location: "Gurugram, Haryana, India",
      summary:
        "Built core Salesforce CRM customizations and automation workflows, establishing strong enterprise backend and UI foundations.",
      highlights: [
        "Developed custom business logic and event-driven automation using Apex classes, Triggers, and Salesforce Flows.",
        "Built responsive internal UI components and custom pages using Lightning Web Components (LWC) and Visualforce (VF).",
        "Collaborated on CRM data modeling, integration testing, and deployment workflows across client sandboxes.",
      ],
      stack: ["Salesforce", "Apex", "Triggers", "Flows", "LWC", "Visualforce", "SOQL"],
    },
  ] as ExperienceItem[],
  projects: [
    {
      id: "ai-locum-shift-engine",
      title: "AI Medical Locum Shift & Email Engine",
      category: "Production AI",
      badge: "Production · Healthcare ATS",
      tagline:
        "End-to-end Java Spring Boot + LangChain4j pipeline turning unstructured hospital shift emails & attachments into Salesforce ATS actions.",
      problem:
        "Medical locum staffing agencies receive high-volume shift requests from hospitals across varied email formats and attachments (PDFs, docs, spreadsheets), requiring manual triage before entering Salesforce.",
      architecture: [
        "Hospital / Agency Email + Any Attachment",
        "Spring Boot Middleware & Parser",
        "LangChain4j + Prompt Monitoring",
        "Eval Suite (>90% Accuracy)",
        "Salesforce Locum ATS Logic",
      ],
      impact:
        "Deployed full backend-to-Salesforce integration on client servers with >90% extraction accuracy verified via continuous prompt monitoring and evaluation tests.",
      metrics: [">90% Eval Accuracy", "All Attachment Types", "End-to-End Deployed"],
      stack: ["Java", "Spring Boot", "LangChain4j", "Prompt Engineering", "Evals", "Salesforce API"],
      featured: true,
      deepDive: {
        scope: "End-to-End Ownership: Backend Architecture → Server Deployment → Salesforce Integration",
        engineeringHighlights: [
          "Built a Java Spring Boot + LangChain4j ingestion service capable of parsing hospital/agency shift emails along with all attachment formats (PDF, DOCX, spreadsheets, etc.).",
          "Engineered structured prompt templates and deterministic output schemas mapped directly to Salesforce Medical Locum ATS business logic.",
          "Implemented continuous prompt monitoring and automated evaluation test suites to sustain >90% extraction accuracy in production.",
          "Deployed and integrated the complete middleware directly on client servers alongside their existing application.",
        ],
      },
    },
    {
      id: "custom-salesforce-mcp",
      title: "Custom Salesforce MCP Server",
      category: "Production AI",
      badge: "Production · Client Deployed",
      tagline:
        "Custom Model Context Protocol (MCP) server built from scratch to give AI agents structured, secure tool access to Salesforce CRM.",
      problem:
        "Enterprise AI assistants needed reliable, context-aware access to live Salesforce objects, workflows, and custom business rules without brittle point-to-point prompt hacks.",
      architecture: [
        "AI Agent / LLM Client",
        "Custom MCP Server (Tools & Context)",
        "Auth & Guardrail Layer",
        "Salesforce CRM Objects & Flows",
      ],
      impact:
        "Designed, built from scratch, and deployed to client environments—standardizing how AI agents read context and trigger Salesforce operations.",
      metrics: ["Built from Scratch", "Client Production", "Context Management"],
      stack: ["MCP", "Agentic AI", "Context Management", "Salesforce", "REST APIs"],
      featured: true,
      deepDive: {
        scope: "End-to-End Ownership: Protocol Design → Custom MCP Server → Client Deployment",
        engineeringHighlights: [
          "Designed and implemented a Custom Model Context Protocol (MCP) server from scratch tailored to enterprise Salesforce orgs.",
          "Exposed structured, schema-validated tools and context resources so AI agents can safely query records and trigger CRM workflows.",
          "Deployed to client environments with clean separation between agent reasoning, MCP tool boundaries, and Salesforce permissions.",
        ],
      },
    },
    {
      id: "automated-pdf-middleware",
      title: "Automated Multi-Scenario PDF Middleware",
      category: "Production AI",
      badge: "Production · Microservice",
      tagline:
        "Server-hosted Java PDF generation application seamlessly bridged with Salesforce LWC and Visualforce pages.",
      problem:
        "Complex multi-scenario client documents exceeded native CRM template flexibility and needed dynamic server-side rendering triggered directly from Salesforce.",
      architecture: [
        "Salesforce LWC / Visualforce Trigger",
        "Middleware REST Bridge",
        "Java PDF Generation Service",
        "Scenario-Based Document Output",
      ],
      impact:
        "Automated multi-scenario document generation end-to-end, reducing manual formatting and integrating cleanly with existing Salesforce workflows.",
      metrics: ["Multi-Scenario", "LWC + VF Integrated", "Server Hosted"],
      stack: ["Java", "Spring Boot", "LWC", "Visualforce", "PDF Generation", "REST"],
      featured: true,
      deepDive: {
        scope: "End-to-End Ownership: Salesforce UI (LWC/VF) → Java PDF Microservice → Server Hosting",
        engineeringHighlights: [
          "Built a standalone Java-based PDF generation application hosted on the server to handle complex, scenario-driven document layouts.",
          "Integrated Visualforce (VF) pages and Lightning Web Components (LWC) with middleware REST endpoints for seamless user-triggered generation.",
          "Decoupled heavy PDF rendering from Salesforce governor limits by offloading document assembly to the Java microservice.",
        ],
      },
    },
    {
      id: "ai-agent-architecture-notes",
      title: "Enterprise AI Agent Architecture Notes",
      category: "Open Source",
      badge: "GitHub · Architecture",
      tagline:
        "Architectural study guides and system design matrices for Salesforce Agentforce, Einstein Trust Layer, and the Atlas Reasoning Engine.",
      problem:
        "Designing enterprise autonomous agents requires clear patterns for reasoning loops, trust boundaries, grounding, and guardrails.",
      architecture: [
        "User Intent",
        "Atlas Reasoning Engine",
        "Einstein Trust Layer (Guardrails)",
        "Agentforce Actions & Data",
      ],
      impact:
        "Open-source reference repository with Mermaid architecture diagrams and structured guides for designing secure enterprise AI agents.",
      stack: ["Agentforce", "Atlas Reasoning", "Einstein Trust Layer", "System Design", "Mermaid"],
      githubUrl: "https://github.com/Deepak126678/ai-agent-architecture-notes",
      featured: true,
    },
    {
      id: "distributed-booking-platform",
      title: "Distributed Booking Platform",
      category: "Open Source",
      badge: "GitHub · Backend Systems",
      tagline:
        "Containerized Python distributed systems project tackling high-traffic concurrency, caching, async workers, and fault tolerance.",
      problem:
        "High-traffic booking systems fail under concurrent writes, traffic spikes, and partial infrastructure failures without proper isolation.",
      architecture: [
        "Traffic Routing",
        "App Logic & Concurrency Control",
        "Cache + Async Processing",
        "Observability & Fault Tolerance",
      ],
      impact:
        "Hands-on distributed backend architecture evolving incrementally with load testing and failure-mode documentation.",
      stack: ["Python", "Distributed Systems", "Concurrency", "Caching", "Async", "Docker"],
      githubUrl: "https://github.com/Deepak126678/distributed-booking-platform",
    },
    {
      id: "networking-and-dsa",
      title: "Networking for System Design & Java DSA",
      category: "Open Source",
      badge: "GitHub · Foundations",
      tagline:
        "Practical Python networking labs (OSI, TCP 3-way handshake, DNS) paired with clean, tested Java DSA implementations.",
      problem:
        "Strong AI and backend engineering relies on rock-solid fundamentals in network protocols, algorithms, and data structures.",
      architecture: [
        "OSI & DNS Labs (Python)",
        "TCP/UDP Socket Demos",
        "Java DSA Implementations",
        "Structured Revision Notes",
      ],
      impact:
        "Maintained open-source engineering repositories demonstrating core CS depth across Python networking and Java algorithms.",
      stack: ["Python", "Java", "TCP/IP", "DNS", "DSA", "System Design"],
      githubUrl: "https://github.com/Deepak126678/networking-for-system-design",
    },
  ] as ProjectItem[],
  skillGroups: [
    {
      title: "AI & Agentic Systems",
      subtitle: "LLM orchestration, protocols & reliability",
      skills: [
        "Agentic AI Development",
        "Model Context Protocol (MCP)",
        "LangChain4j",
        "Prompt Engineering",
        "Context Management",
        "Prompt Monitoring & Evals",
        "Salesforce Agentforce",
        "Claude Architecture",
      ],
    },
    {
      title: "Backend & Middleware",
      subtitle: "Production APIs & document processing",
      skills: [
        "Java",
        "Spring Boot",
        "Python",
        "RESTful Microservices",
        "Multi-Format Attachment Parsing",
        "Automated PDF Generation",
        "Server Deployment",
        "Distributed Systems",
      ],
    },
    {
      title: "Salesforce Platform",
      subtitle: "Enterprise CRM & custom UI",
      skills: [
        "Apex",
        "Triggers & Flows",
        "Lightning Web Components (LWC)",
        "Visualforce (VF)",
        "SOQL & Data Modeling",
        "CRM Middleware Integration",
        "Medical Locum ATS Workflows",
      ],
    },
    {
      title: "Cloud, Data & CS Core",
      subtitle: "Infrastructure, analytics & fundamentals",
      skills: [
        "Cloud Computing",
        "Docker & Containers",
        "Tableau & Data Analytics",
        "JavaScript / TypeScript",
        "Networking (TCP/IP, DNS)",
        "Data Structures & Algorithms",
        "Git & GitHub",
      ],
    },
  ] as SkillGroup[],
  certifications: [
    {
      title: "Salesforce Certified Agentforce Specialist",
      issuer: "Salesforce",
      tag: "Agentic AI",
    },
    {
      title: "Claude Certified Architect",
      issuer: "Anthropic / Claude",
      tag: "AI Architecture",
    },
    {
      title: "Data Analytics & Visualization Job Simulation",
      issuer: "Accenture North America",
      tag: "Analytics",
    },
    {
      title: "Tableau Training",
      issuer: "Data Visualization",
      tag: "BI & Data",
    },
    {
      title: "Cloud Computing",
      issuer: "Cloud Infrastructure",
      tag: "Cloud",
    },
  ] as CertificationItem[],
  education: [
    {
      degree: "B.Tech in Computer Science (AI Specialization)",
      institution: "Gurugram University",
      period: "August 2020 – August 2024",
      focus: "Artificial Intelligence, Software Engineering, Algorithms & Systems",
    },
    {
      degree: "Diploma in Robotics and Automation",
      institution: "Shri Vishwakarma Skill University",
      period: "June 2019 – June 2020",
      focus: "Robotics Technology, Automation Systems & Hardware-Software Integration",
    },
  ] as EducationItem[],
};
