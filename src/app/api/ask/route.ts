import { NextResponse } from "next/server";
import Anthropic from "@anthropic-ai/sdk";
import { bioContext, fallbackAnswers } from "@/lib/bio";
import { checkRateLimit } from "@/lib/rateLimit";

// The Anthropic SDK needs the Node runtime (not edge).
export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const OPENROUTER_MODEL = process.env.OPENROUTER_MODEL || process.env.AI_MODEL || "openai/gpt-4o-mini";
const ANTHROPIC_MODEL = process.env.AI_MODEL || "claude-3-5-haiku-latest";

function getClientIp(req: Request): string {
  const forwardedFor = req.headers.get("x-forwarded-for");
  if (forwardedFor) return forwardedFor.split(",")[0].trim();
  const realIp = req.headers.get("x-real-ip");
  if (realIp) return realIp;
  return "unknown";
}


/**
 * Only allow requests that plausibly originate from this site's own pages
 * (fetch() from the browser sends Origin on cross-site and same-site
 * requests in most modern browsers). This is a soft guard, not a hard
 * security boundary, but it stops trivial third-party scripts from riding
 * on this endpoint and burning API quota.
 */
function isAllowedOrigin(req: Request): boolean {
  const origin = req.headers.get("origin");
  // Same-origin requests (e.g. curl, server-to-server, some browsers on
  // same-origin navigations) may omit Origin entirely - allow those through.
  if (!origin) return true;

  let originHost: string;
  try {
    originHost = new URL(origin).host;
  } catch {
    return false;
  }

  // The request's own Host header is the real source of truth for "this
  // site" - it matches regardless of which hostname/port/domain is used
  // (localhost, 127.0.0.1, a custom domain, a Vercel preview URL, etc.).
  const host = req.headers.get("host");
  if (host && originHost === host) return true;

  // Fallback allowlist for deployments where a proxy changes the Host header.
  const allowed = new Set(
    [process.env.NEXT_PUBLIC_SITE_URL, process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : undefined].filter(
      Boolean
    ) as string[]
  );
  for (const allowedUrl of allowed) {
    try {
      if (new URL(allowedUrl).host === originHost) return true;
    } catch {
      continue;
    }
  }
  return false;
}

const FORBIDDEN_PATTERNS = [
  /\b(sex|sexual|nude|porn|explicit|adult|fetish|lesbian|gay|xxx|erotic)\b/i,
  /\b(hate|racist|slur|nazi|terrorist|bomb|kill|murder|weapon|assault)\b/i,
  /\b(drug|cocaine|heroin|meth|lsd|hack|phish|scam|fraud)\b/i,
  /\b(politics|election|government|president|minister|religion|church|mosque|temple)\b/i,
  /\b(sexual content|adult content|naked|pornographic)\b/i,
];

const PROFILE_HINTS = [
  "nakul",
  "bukkawar",
  "experience",
  "backend",
  "genai",
  "rag",
  "mcp",
  "agent",
  "ai",
  "java",
  "python",
  "typescript",
  "javascript",
  "spring",
  "quarkus",
  "node",
  "fastapi",
  "react",
  "angular",
  "aws",
  "gcp",
  "azure",
  "kafka",
  "kubernetes",
  "docker",
  "bmw",
  "ibm",
  "hdfc",
  "fastag",
  "at&t",
  "att",
  "telecom",
  "healthcare",
  "horizon",
  "bcbs",
  "bank",
  "banking",
  "bestseller",
  "fabric",
  "forecasting",
  "pandas",
  "numpy",
  "langgraph",
  "postgresql",
  "pgvector",
  "mongodb",
  "mysql",
  "rcoem",
  "nagpur",
  "education",
  "degree",
  "project",
  "resume",
  "cv",
  "contact",
  "email",
  "linkedin",
  "github",
  "remote",
  "hire",
  "job",
  "role",
  "fit",
  "skills",
  "projects",
  "work",
  "career",
  "start",
  "notice",
  "availab",
  "join",
  "llm",
  "trellis",
  "importer",
  "matcha",
  "co2mos",
  "architect",
  "doccheck",
  "kissan",
  "fabric.ai",
  "graphql",
];

function validateQuestion(question: string): { ok: boolean; message?: string } {
  const normalized = question.toLowerCase();

  if (normalized.length < 3) {
    return { ok: false, message: "Please ask a real question about Nakul's experience, projects, or skills." };
  }

  if (FORBIDDEN_PATTERNS.some((pattern) => pattern.test(normalized))) {
    return {
      ok: false,
      message: "I can only help with questions about Nakul's background, work, skills, projects, and hiring fit.",
    };
  }

  const hasProfileHint = PROFILE_HINTS.some((hint) => normalized.includes(hint));
  const looksLikeGeneralChat = !hasProfileHint;

  if (looksLikeGeneralChat) {
    const generalTopics = [
      "hello",
      "hi",
      "who are you",
      "what is the weather",
      "tell me a joke",
      "write code",
      "math",
      "science",
      "movie",
      "song",
      "travel",
      "recipe",
      "relationship",
      "love",
    ];

    const generalMatch = generalTopics.some((topic) => normalized.includes(topic));
    if (!generalMatch) {
      return {
        ok: false,
        message: "I can only answer questions related to Nakul's profile, work, GenAI projects, and hiring fit.",
      };
    }
  }

  return { ok: true };
}

/**
 * Deterministic answer used when there is no API key or the API call fails.
 * Keeps the demo working on static/keyless deploys.
 */
function fallback(question: string): string {
  const hit = fallbackAnswers.find((f) => f.match.test(question));
  if (hit) return hit.answer;
  return "I can answer questions about Nakul's work at BMW and IBM, his LLM side projects (RAG, MCP, TrellisLLM), his stack and his availability. For anything else, email him at nakulbukkawar07@gmail.com.";
}

export async function POST(req: Request) {
  if (!isAllowedOrigin(req)) {
    return NextResponse.json({ error: "Forbidden." }, { status: 403 });
  }

  const ip = getClientIp(req);
  const rateLimit = await checkRateLimit(ip);
  if (!rateLimit.ok) {
    return NextResponse.json(
      { error: "Too many requests. Please slow down and try again shortly." },
      { status: 429, headers: { "Retry-After": String(rateLimit.retryAfterSec ?? 60) } }
    );
  }

  let question = "";
  try {
    const body = await req.json();
    question = typeof body?.question === "string" ? body.question.trim() : "";
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  if (!question) {
    return NextResponse.json({ error: "Ask a question first." }, { status: 400 });
  }
  if (question.length > 500) question = question.slice(0, 500);

  const validation = validateQuestion(question);
  if (!validation.ok) {
    return NextResponse.json({
      answer: validation.message,
      source: "blocked",
    });
  }

  const openRouterKey = process.env.OPENROUTER_API_KEY;
  const anthropicKey = process.env.ANTHROPIC_API_KEY;

  // No key configured -> seamless canned answer.
  if (!openRouterKey && !anthropicKey) {
    return NextResponse.json({ answer: fallback(question), source: "fallback" });
  }

  try {
    if (openRouterKey) {
      const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${openRouterKey}`,
          "Content-Type": "application/json",
          "HTTP-Referer": "http://localhost:3000",
          "X-Title": "Nakul Portfolio",
        },
        body: JSON.stringify({
          model: OPENROUTER_MODEL,
          messages: [
            { role: "system", content: bioContext },
            { role: "user", content: question },
          ],
          temperature: 0.4,
          max_tokens: 400,
        }),
      });

      if (!res.ok) {
        const body = await res.text().catch(() => "");
        throw new Error(`OpenRouter error: ${res.status} ${body.slice(0, 300)}`);
      }

      const data = await res.json();
      const answer = data?.choices?.[0]?.message?.content?.trim();

      if (answer) {
        return NextResponse.json({ answer, source: "ai" });
      }
    }

    if (anthropicKey) {
      const client = new Anthropic({ apiKey: anthropicKey });
      const msg = await client.messages.create({
        model: ANTHROPIC_MODEL,
        max_tokens: 400,
        system: bioContext,
        messages: [{ role: "user", content: question }],
      });

      const answer = msg.content
        .filter((b): b is Anthropic.TextBlock => b.type === "text")
        .map((b) => b.text)
        .join("\n")
        .trim();

      return NextResponse.json({
        answer: answer || fallback(question),
        source: answer ? "ai" : "fallback",
      });
    }
  } catch (err) {
    // Never break the demo: degrade to the canned answer, but log why so
    // real failures (bad key, wrong model, no credits) are visible in
    // server logs instead of silently masquerading as "working".
    console.error("/api/ask AI provider failed:", err instanceof Error ? err.message : err);
    return NextResponse.json({ answer: fallback(question), source: "fallback" });
  }

  return NextResponse.json({ answer: fallback(question), source: "fallback" });
}
