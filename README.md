# Deepak Kumar Thakur — Engineering portfolio

Personal portfolio for a Salesforce and backend engineer. Built with Next.js App Router, TypeScript and Tailwind CSS.

## Editorial redesign

- Warm editorial design aligned with Deepak's LinkedIn banner.
- Dedicated case studies for email intelligence, custom MCP integration and document generation.
- An interactive, explicitly synthetic email validation lab (no live client data or telemetry).
- Public GitHub projects, experience, credentials and contact details.
- Portfolio assistant using curated public facts and keyword retrieval by default, with optional neural retrieval and LLM providers. Ctrl/Cmd+K opens quick navigation.

## Local development

```bash
npm ci
npm run dev
npm run lint
npm test
npm run build
```

Optional server-side environment variables:
- `GEMINI_API_KEY` or `OPENAI_API_KEY` to enable generated responses based on verified public portfolio facts.
- `PORTFOLIO_NEURAL_RETRIEVAL=true` to enable the existing MiniLM retrieval model when keyword retrieval is not a strong match. The first model load can be slow.

The assistant is not given client-specific information. The lab simulates validation only and does not send writes to external systems. All architecture diagrams are conceptual.

Deploy on Vercel using the existing project configuration. Review this branch's preview deployment before merging into the production branch.
