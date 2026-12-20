import { sourceById } from './knowledge';
import { ENUMS, LIMITS, MAX_QUESTION, type Answer, type Citation } from './contract';
import { KNOWLEDGE_BLOCK, MASTER_PROMPT, MASTER_TOOL, TOOLS, VERIFIER_PROMPT, VERIFIER_TOOL } from './prompt';
export { Limiter } from './limiter';
import type { Limiter, ReserveResult } from './limiter';

interface Env {
  LIMITER: DurableObjectNamespace<Limiter>;
  ANTHROPIC_API_KEY: string; // secret
  TURNSTILE_SECRET: string; // secret
  HASH_SALT: string; // secret
  ALLOWED_ORIGINS: string; // comma-separated, exact origins
  MODEL: string;
  CHAT_ENABLED: string;
  PER_USER_LIMIT: string;
  GLOBAL_DAILY_LIMIT: string;
}

const MAX_BODY_BYTES = 4096;
const MAX_CONTEXT = 900;
const WINDOW_MS = 24 * 60 * 60 * 1000;
const MIN_GAP_MS = 8000;
const UPSTREAM_TIMEOUT_MS = 40000;

class HttpError extends Error {
  constructor(
    public status: number,
    message: string,
    public extra: Record<string, unknown> = {},
  ) {
    super(message);
  }
}

function corsHeaders(origin: string): HeadersInit {
  return {
    'Access-Control-Allow-Origin': origin,
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
    'Access-Control-Max-Age': '600',
    Vary: 'Origin',
  };
}

function json(body: unknown, status: number, origin: string | null): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
      'Referrer-Policy': 'no-referrer',
      ...(origin ? corsHeaders(origin) : {}),
    },
  });
}

function allowedOrigin(req: Request, env: Env): string | null {
  const origin = req.headers.get('Origin');
  if (!origin) return null;
  const list = env.ALLOWED_ORIGINS.split(',').map((s) => s.trim()).filter(Boolean);
  return list.includes(origin) ? origin : null;
}

// Expands IPv6 and keeps the /64 so rotating addresses inside one subnet share a quota.
function clientKeyMaterial(ip: string): string {
  if (!ip.includes(':')) return ip;
  const [head, tail = ''] = ip.split('::');
  const h = head ? head.split(':') : [];
  const t = tail ? tail.split(':') : [];
  const groups = ip.includes('::') ? [...h, ...Array(Math.max(0, 8 - h.length - t.length)).fill('0'), ...t] : h;
  return groups.slice(0, 4).map((g) => g.padStart(4, '0')).join(':');
}

async function sha256Hex(input: string): Promise<string> {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(input));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

function clean(s: unknown, max: number): string {
  if (typeof s !== 'string') return '';
  // eslint-disable-next-line no-control-regex
  return s.replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, ' ').trim().slice(0, max);
}

async function verifyTurnstile(token: string, ip: string, env: Env, origin: string): Promise<void> {
  const form = new FormData();
  form.set('secret', env.TURNSTILE_SECRET);
  form.set('response', token);
  form.set('remoteip', ip);
  const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'POST',
    body: form,
    signal: AbortSignal.timeout(8000),
  });
  const data = (await res.json()) as { success?: boolean; hostname?: string };
  if (!data.success || data.hostname !== new URL(origin).hostname) {
    throw new HttpError(403, 'Bot check failed. Refresh the page and try again.');
  }
}

type Reserve = { stub: DurableObjectStub<Limiter>; result: ReserveResult };

async function reserve(env: Env, name: string, limit: number, gap: number): Promise<Reserve> {
  const stub = env.LIMITER.get(env.LIMITER.idFromName(name));
  return { stub, result: await stub.reserve(limit, WINDOW_MS, gap) };
}

type ToolResult = Record<string, unknown>;

async function callClaude(
  env: Env,
  roleTitle: string,
  rolePrompt: string,
  tool: { name: string },
  userContent: string,
): Promise<ToolResult> {
  const res = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: {
      'content-type': 'application/json',
      'x-api-key': env.ANTHROPIC_API_KEY,
      'anthropic-version': '2023-06-01',
    },
    body: JSON.stringify({
      model: env.MODEL,
      max_tokens: 1800,
      temperature: 0,
      system: [
        { type: 'text', text: KNOWLEDGE_BLOCK, cache_control: { type: 'ephemeral' } },
        { type: 'text', text: `${roleTitle}\n\n${rolePrompt}` },
      ],
      tools: TOOLS,
      tool_choice: { type: 'tool', name: tool.name },
      messages: [{ role: 'user', content: userContent }],
    }),
    signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
  });
  if (!res.ok) throw new Error(`upstream ${res.status}`);
  const data = (await res.json()) as { content?: { type: string; input?: ToolResult }[] };
  const block = data.content?.find((c) => c.type === 'tool_use');
  if (!block?.input) throw new Error('no tool output');
  return block.input;
}

const strList = (v: unknown, { n, len }: { n: number; len: number }) =>
  Array.isArray(v) ? v.slice(0, n).map((x) => clean(x, len)).filter(Boolean) : [];

const oneOf = <T extends string>(v: unknown, allowed: readonly T[], fallback: T): T =>
  allowed.includes(v as T) ? (v as T) : fallback;

// Rebuilds the response from validated pieces: only known source ids survive and their
// titles/URLs always come from our own library, never from the model.
function sanitize(raw: ToolResult): Answer {
  const citations = (Array.isArray(raw.citations) ? raw.citations.slice(0, LIMITS.citations.n) : [])
    .map((c: { source_id?: string; locator?: string; support?: string }) => {
      const src = typeof c.source_id === 'string' ? sourceById(c.source_id) : undefined;
      return src
        ? { id: src.id, title: src.title, url: src.url, locator: clean(c.locator, LIMITS.locator), support: clean(c.support, LIMITS.support) }
        : null;
    })
    .filter((c): c is Citation => c !== null);

  const v = (raw.verification ?? {}) as ToolResult;
  const verdict = oneOf(v.verdict, ENUMS.verdict, 'corrected');
  let status = oneOf(raw.status, ENUMS.status, 'out_of_scope');
  let requirement = oneOf(raw.requirement_status, ENUMS.requirement_status, 'not_found_in_sources');
  if (status === 'answered' && citations.length === 0) requirement = 'not_found_in_sources';
  if (verdict === 'needs_context') status = 'needs_context';

  return {
    status,
    program: oneOf(raw.program, ENUMS.program, 'unclear'),
    clarifying_questions: strList(raw.clarifying_questions, LIMITS.clarifying_questions),
    bottom_line: clean(raw.bottom_line, LIMITS.bottom_line),
    requirement_status: requirement,
    explanation: clean(raw.explanation, LIMITS.explanation),
    citations,
    suggested_inspector_response: clean(raw.suggested_inspector_response, LIMITS.suggested_inspector_response),
    follow_up_actions: strList(raw.follow_up_actions, LIMITS.follow_up_actions),
    caveats: strList(raw.caveats, LIMITS.caveats),
    verification: {
      verdict,
      issues_found: strList(v.issues_found, LIMITS.issues_found),
      confidence: oneOf(v.confidence, ENUMS.confidence, 'low'),
    },
  };
}

async function handleChat(req: Request, env: Env, origin: string): Promise<Response> {
  if (env.CHAT_ENABLED !== 'true') throw new HttpError(503, 'The demo is temporarily unavailable.');

  if (!(req.headers.get('Content-Type') ?? '').toLowerCase().startsWith('application/json')) {
    throw new HttpError(415, 'Unsupported content type.');
  }
  const declared = Number(req.headers.get('Content-Length') ?? '0');
  if (declared > MAX_BODY_BYTES) throw new HttpError(413, 'Request too large.');
  const raw = await req.text();
  if (new TextEncoder().encode(raw).length > MAX_BODY_BYTES) throw new HttpError(413, 'Request too large.');

  let body: { question?: unknown; context?: unknown; turnstileToken?: unknown };
  try {
    body = JSON.parse(raw);
  } catch {
    throw new HttpError(400, 'Invalid request.');
  }
  const question = clean(body.question, MAX_QUESTION);
  const context = clean(body.context, MAX_CONTEXT);
  const token = clean(body.turnstileToken, 2048);
  if (question.length < 8) throw new HttpError(400, 'Please enter a complete question.');
  if (!token) throw new HttpError(400, 'Bot check missing.');

  const ip = req.headers.get('CF-Connecting-IP');
  if (!ip) throw new HttpError(400, 'Invalid request.');

  // Cheapest checks first: bot challenge, then quotas, then the paid model calls.
  await verifyTurnstile(token, ip, env, origin);

  const perUser = Number(env.PER_USER_LIMIT) || 5;
  const perDay = Number(env.GLOBAL_DAILY_LIMIT) || 100;
  const userHash = await sha256Hex(`${env.HASH_SALT}:${clientKeyMaterial(ip)}`);

  const user = await reserve(env, `u:${userHash}`, perUser, MIN_GAP_MS);
  if (!user.result.ok) {
    const r = user.result;
    throw new HttpError(429, r.reason === 'gap' ? 'Please wait a few seconds between questions.' : 'Demo limit reached for today. Contact us for a full walkthrough.', {
      retryAfterSec: r.retryAfterSec,
      ...(r.reason === 'limit' ? { remaining: 0, limit: perUser } : {}),
    });
  }
  const global = await reserve(env, 'global', perDay, 0);
  if (!global.result.ok) {
    await user.stub.refund();
    throw new HttpError(503, 'The demo has reached its daily capacity. Please try again tomorrow.');
  }

  try {
    const input = `<user_question>${question}</user_question>\n<additional_context>${context || 'none'}</additional_context>`;
    const draft = await callClaude(env, 'PASS 1 — MASTER', MASTER_PROMPT, MASTER_TOOL, input);
    const verified = await callClaude(
      env,
      'PASS 2 — VERIFICATION',
      VERIFIER_PROMPT,
      VERIFIER_TOOL,
      `${input}\n<draft_answer>${JSON.stringify(draft)}</draft_answer>`,
    );
    return json({ answer: sanitize(verified), remaining: user.result.remaining, limit: perUser }, 200, origin);
  } catch {
    await Promise.allSettled([user.stub.refund(), global.stub.refund()]);
    throw new HttpError(502, 'The assistant could not complete this request. Please try again.');
  }
}

export default {
  async fetch(req: Request, env: Env): Promise<Response> {
    const url = new URL(req.url);
    const origin = allowedOrigin(req, env);

    try {
      if (url.pathname !== '/api/chat') throw new HttpError(404, 'Not found.');
      if (!origin) throw new HttpError(403, 'Forbidden.');
      if (req.method === 'OPTIONS') return new Response(null, { status: 204, headers: corsHeaders(origin) });
      if (req.method !== 'POST') throw new HttpError(405, 'Method not allowed.');
      return await handleChat(req, env, origin);
    } catch (e) {
      if (e instanceof HttpError) {
        return json({ error: e.message, ...e.extra }, e.status, origin);
      }
      return json({ error: 'Unexpected error.' }, 500, origin);
    }
  },
} satisfies ExportedHandler<Env>;
