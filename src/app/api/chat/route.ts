import path from "node:path";
import { NextRequest, NextResponse } from "next/server";
import embeddingsData from "@/data/embeddings.json";
import { PORTFOLIO } from "@/data/portfolio";

interface EmbeddedChunk {
  id: string;
  answer: string;
  vector: number[];
}

const CHUNKS = embeddingsData as EmbeddedChunk[];

const SYSTEM_PROMPT = `You are Deepak's AI Portfolio Assistant on his personal website.
Answer concisely (2-4 sentences) and helpfully.
- If the visitor asks about Deepak Kumar Thakur, use ONLY the verified facts below and the retrieved context.
- If the visitor asks a general technical concept (like "what is an MCP server?" or "what is LangChain4j?"), briefly explain the concept AND connect it back to Deepak's real project when relevant.

Verified Profile Facts:
- Name: Deepak Kumar Thakur | Role: Application Developer at Wakencode Technologies (June 2025 – Present), previously Software Trainee (Dec 2024 – May 2025). 2 years total experience. Location: Gurugram, India.
- Projects:
  1. Custom Salesforce MCP Server built from scratch and deployed for clients.
  2. AI Shift-Email Automation for a medical locum ATS company using Java, Spring Boot, LangChain4j, supporting all attachment formats, connected to Salesforce logic, with prompt monitoring & eval testing (>90% accuracy).
  3. Automated Java PDF Generation microservice integrated with Salesforce Visualforce (VF), LWC, and middleware APIs.
- Open Source (github.com/Deepak126678): ai-agent-architecture-notes, distributed-booking-platform, networking-for-system-design, DSA.
- Certifications: Salesforce Certified Agentforce Specialist, Claude Certified Architect, Accenture Data Analytics & Visualization, Tableau Training, Cloud Computing.
- Education: B.Tech Computer Science (AI specialization) from Gurugram University (2020-2024); Diploma in Robotics & Automation from Shri Vishwakarma Skill University (2019-2020).
- Contact: deepakdeepak01533@gmail.com | linkedin.com/in/deepak-kumar-thakur`;

let extractorPromise: Promise<
  (text: string, opts: { pooling: "mean"; normalize: boolean }) => Promise<{ data: Float32Array }>
> | null = null;

async function getExtractor() {
  if (!extractorPromise) {
    extractorPromise = (async () => {
      const { pipeline, env } = await import("@huggingface/transformers");
      env.cacheDir = process.env.VERCEL
        ? "/tmp/hf-cache"
        : path.join(process.cwd(), ".hf-cache");
      const pipe = await pipeline("feature-extraction", "Xenova/all-MiniLM-L6-v2", {
        dtype: "q8",
      });
      return pipe as unknown as (
        text: string,
        opts: { pooling: "mean"; normalize: boolean }
      ) => Promise<{ data: Float32Array }>;
    })();
  }
  return extractorPromise;
}

function cosineSimilarity(a: Float32Array | number[], b: number[]): number {
  let dot = 0;
  for (let i = 0; i < b.length; i++) {
    dot += a[i] * b[i];
  }
  return dot;
}

async function retrieveContext(query: string): Promise<{
  context: string;
  topId: string;
  score: number;
}> {
  try {
    const extractor = await getExtractor();
    const output = await extractor(query, { pooling: "mean", normalize: true });
    const queryVec = output.data;

    const ranked = CHUNKS.map((chunk) => ({
      chunk,
      score: cosineSimilarity(queryVec, chunk.vector),
    })).sort((a, b) => b.score - a.score);

    const top = ranked[0];
    const distinctSecond = ranked.find((r) => r.chunk.id !== top.chunk.id);
    const context =
      distinctSecond && distinctSecond.score >= top.score * 0.88 && distinctSecond.score >= 0.45
        ? `${top.chunk.answer}\n\n${distinctSecond.chunk.answer}`
        : top.chunk.answer;

    return { context, topId: top.chunk.id, score: top.score };
  } catch {
    return {
      context: `Deepak Kumar Thakur is an AI & Application Developer at Wakencode Technologies (${PORTFOLIO.email}).`,
      topId: "fallback",
      score: 0.4,
    };
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const message = typeof body?.message === "string" ? body.message.trim() : "";

    if (!message) {
      return NextResponse.json({ error: "Message is required" }, { status: 400 });
    }

    // Step 1: Retrieve relevant portfolio context via local neural embeddings
    const { context, topId, score } = await retrieveContext(message);

    // Step 2: Generate natural answer with Gemini (free tier) or OpenAI if key is set
    const geminiKey = process.env.GEMINI_API_KEY;
    if (geminiKey) {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${geminiKey}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: SYSTEM_PROMPT }] },
            contents: [
              {
                role: "user",
                parts: [
                  {
                    text: `Retrieved Portfolio Context:\n${context}\n\nVisitor Question: ${message}`,
                  },
                ],
              },
            ],
            generationConfig: { maxOutputTokens: 260, temperature: 0.35 },
          }),
        }
      );

      if (res.ok) {
        const data = await res.json();
        const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (reply) {
          return NextResponse.json({
            reply,
            mode: "rag-gemini",
            matched: topId,
            score: Number(score.toFixed(3)),
          });
        }
      }
    }

    const openaiKey = process.env.OPENAI_API_KEY;
    if (openaiKey) {
      const res = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${openaiKey}`,
        },
        body: JSON.stringify({
          model: "gpt-4o-mini",
          messages: [
            { role: "system", content: SYSTEM_PROMPT },
            {
              role: "user",
              content: `Retrieved Portfolio Context:\n${context}\n\nVisitor Question: ${message}`,
            },
          ],
          max_tokens: 240,
          temperature: 0.35,
        }),
      });

      if (res.ok) {
        const data = await res.json();
        const reply = data?.choices?.[0]?.message?.content;
        if (reply) {
          return NextResponse.json({
            reply,
            mode: "rag-openai",
            matched: topId,
            score: Number(score.toFixed(3)),
          });
        }
      }
    }

    // Step 3: Zero-key retrieval fallback
    if (score < 0.35) {
      return NextResponse.json({
        reply:
          "I'm currently running in **Local Retrieval Mode** (add `GEMINI_API_KEY` in `.env.local` or Vercel for full conversational AI). " +
          "Ask me about Deepak's **Custom Salesforce MCP, LangChain4j pipeline, backend stack, certifications, or education**!",
        mode: "rag-retrieval-only",
        score: Number(score.toFixed(3)),
      });
    }

    return NextResponse.json({
      reply: context,
      mode: "rag-retrieval-only",
      matched: topId,
      score: Number(score.toFixed(3)),
    });
  } catch {
    return NextResponse.json(
      {
        reply:
          "Sorry, something went wrong. Try asking about Deepak's MCP server, LangChain4j pipeline, or certifications!",
      },
      { status: 200 }
    );
  }
}
