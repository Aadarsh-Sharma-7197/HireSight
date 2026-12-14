import { ChatGoogleGenerativeAI, GoogleGenerativeAIEmbeddings } from "@langchain/google-genai";
import { StringOutputParser } from "@langchain/core/output_parsers";

export const DEFAULT_CHAT_MODEL = process.env.AI_CHAT_MODEL || "gemini-2.5-flash";
export const DEFAULT_EMBEDDING_MODEL = process.env.AI_EMBEDDING_MODEL || "gemini-embedding-001";
export const DEFAULT_EMBEDDING_VERSION = "v1";

function getApiKey() {
  const key = process.env.GOOGLE_API_KEY;
  if (!key) {
    throw new Error("GOOGLE_API_KEY is not configured");
  }
  return key;
}

export function createChatModel({ model = DEFAULT_CHAT_MODEL, temperature = 0.3, maxOutputTokens = 4096 } = {}) {
  return new ChatGoogleGenerativeAI({
    model,
    temperature,
    maxOutputTokens,
    apiKey: getApiKey(),
  });
}

export function createEmbeddingModel({ model = DEFAULT_EMBEDDING_MODEL } = {}) {
  return new GoogleGenerativeAIEmbeddings({
    model,
    apiKey: getApiKey(),
  });
}

function stripJsonFences(raw) {
  return String(raw || "")
    .replace(/```json\s*/gi, "")
    .replace(/```\s*/g, "")
    .trim();
}

async function withTimeout(promise, timeoutMs) {
  let timer;
  try {
    return await Promise.race([
      promise,
      new Promise((_, reject) => {
        timer = setTimeout(() => reject(new Error(`AI request timed out after ${timeoutMs}ms`)), timeoutMs);
      }),
    ]);
  } finally {
    clearTimeout(timer);
  }
}

/**
 * Centralized AI invocation with bounded retries, timeout, and optional Zod schema validation.
 * Returns explicit { ok, aiStatus: "generated" | "failed", data, error, meta }.
 */
export async function invokeStructuredAI({
  feature = "general",
  prompt,
  input = {},
  schema = null,
  model = DEFAULT_CHAT_MODEL,
  temperature = 0.3,
  maxOutputTokens = 4096,
  timeoutMs = 25000,
  retries = 1,
}) {
  const startedAt = Date.now();
  let lastError = null;

  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      const llm = createChatModel({ model, temperature, maxOutputTokens });
      const chain = prompt.pipe(llm).pipe(new StringOutputParser());
      const raw = await withTimeout(chain.invoke(input), timeoutMs);
      const cleaned = stripJsonFences(raw);
      const parsed = schema ? schema.parse(JSON.parse(cleaned)) : JSON.parse(cleaned);

      return {
        ok: true,
        aiStatus: "generated",
        data: parsed,
        error: null,
        meta: {
          feature,
          model,
          latencyMs: Date.now() - startedAt,
          attempts: attempt + 1,
        },
      };
    } catch (err) {
      lastError = err;
      const msg = err?.message || String(err);
      const isNonRetryable = msg.includes("403") || msg.includes("API key");
      if (isNonRetryable || attempt >= retries) break;
      await new Promise((r) => setTimeout(r, 400 * (attempt + 1)));
    }
  }

  console.error(`[AI:${feature}] Failed after retries:`, lastError?.message);
  return {
    ok: false,
    aiStatus: "failed",
    data: null,
    error: lastError?.message || "AI generation failed",
    meta: {
      feature,
      model,
      latencyMs: Date.now() - startedAt,
    },
  };
}

/**
 * Generates embeddings in bounded batches with retry support.
 */
export async function embedTexts(texts, { batchSize = 20, model = DEFAULT_EMBEDDING_MODEL } = {}) {
  if (!Array.isArray(texts) || texts.length === 0) {
    return { vectors: [], model, dims: 0 };
  }

  const embedder = createEmbeddingModel({ model });
  const vectors = [];

  for (let i = 0; i < texts.length; i += batchSize) {
    const batch = texts.slice(i, i + batchSize);
    const batchVectors = await withTimeout(embedder.embedDocuments(batch), 25000);
    vectors.push(...batchVectors);
  }

  return {
    vectors,
    model,
    dims: vectors[0]?.length || 0,
  };
}

export async function embedQueryText(text, { model = DEFAULT_EMBEDDING_MODEL } = {}) {
  const embedder = createEmbeddingModel({ model });
  const vector = await withTimeout(embedder.embedQuery(text), 15000);
  return { vector, model, dims: vector.length };
}
