/**
 * Cloudflare Pages Function - contact form handler.
 * POST /api/contact
 *
 * Server-side intermediary between the website form and Google Apps Script (Google Sheets).
 * Never call Google Apps Script directly from the browser.
 */

interface Env {
  GAS_CONTACT_URL?: string;
  GAS_CONTACT_SECRET?: string;
  TURNSTILE_SECRET_KEY?: string;
  RESEND_API_KEY?: string;
  CONTACT_TO_EMAIL?: string;
  CONTACT_FROM_EMAIL?: string;
  CONTACT_ALLOWED_ORIGIN?: string;
}

interface ContactBody {
  name?: string;
  company?: string;
  email?: string;
  phone?: string;
  subject?: string;
  message?: string;
  language?: string;
  source?: string;
  requestId?: string;
  website?: string;
  "cf-turnstile-response"?: string;
}

interface GasResult {
  ok?: boolean;
  id?: string;
  duplicate?: boolean;
  error?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
const LANGS = new Set(["fr", "nl", "es"]);
const SUBJECTS = new Set(["offerte", "sollicitatie", "overig", ""]);

const MAX_NAME = 100;
const MAX_COMPANY = 120;
const MAX_EMAIL = 254;
const MAX_PHONE = 50;
const MAX_SUBJECT = 60;
const MAX_MESSAGE = 5000;
const MAX_SOURCE = 120;
const MAX_BODY_BYTES = 20_000;
const GAS_TIMEOUT_MS = 10_000;

// Simple in-memory best-effort rate limit (per isolate). Not a substitute for Cloudflare rate limiting.
const RATE_WINDOW_MS = 10 * 60 * 1000;
const RATE_MAX = 8;
const hits = new Map<string, { count: number; resetAt: number }>();

function json(data: Record<string, unknown>, status = 200, extraHeaders?: Record<string, string>): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      ...extraHeaders,
    },
  });
}

function getClientIp(request: Request): string {
  return (
    request.headers.get("CF-Connecting-IP") ||
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    "unknown"
  );
}

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = hits.get(ip);
  if (!entry || entry.resetAt <= now) {
    hits.set(ip, { count: 1, resetAt: now + RATE_WINDOW_MS });
    return false;
  }
  entry.count += 1;
  if (entry.count > RATE_MAX) return true;
  return false;
}

function clean(value: unknown, max: number): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, max);
}

function sanitizeForLog(value: string): string {
  return value.replace(/[\r\n\t]/g, " ").slice(0, 120);
}

function isAllowedOrigin(origin: string | null, env: Env): boolean {
  if (!origin) return true; // same-origin / non-browser clients
  const configured = (env.CONTACT_ALLOWED_ORIGIN || "https://www.dpservices.eu")
    .split(",")
    .map((o) => o.trim())
    .filter(Boolean);
  return configured.includes(origin);
}

function corsHeaders(origin: string | null, env: Env): Record<string, string> {
  const allowed = origin && isAllowedOrigin(origin, env) ? origin : "";
  return allowed
    ? {
        "Access-Control-Allow-Origin": allowed,
        "Access-Control-Allow-Methods": "POST, OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type",
        "Vary": "Origin",
      }
    : { Vary: "Origin" };
}

async function verifyTurnstile(token: string, secret: string, ip: string): Promise<boolean> {
  const body = new URLSearchParams({ secret, response: token });
  if (ip && ip !== "unknown") body.set("remoteip", ip);
  const resp = await fetch("https://challenges.cloudflare.com/turnstile/v0/siteverify", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: body.toString(),
  });
  if (!resp.ok) return false;
  const result = (await resp.json()) as { success?: boolean };
  return result.success === true;
}

async function readJsonBody(request: Request): Promise<ContactBody | null> {
  const contentType = request.headers.get("Content-Type") || "";
  if (!contentType.toLowerCase().includes("application/json")) return null;
  const text = await request.text();
  if (text.length > MAX_BODY_BYTES) return null;
  try {
    return JSON.parse(text) as ContactBody;
  } catch {
    return null;
  }
}

async function forwardToGas(payload: Record<string, string>, gasUrl: string): Promise<{ ok: boolean; duplicate: boolean; error?: string }> {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), GAS_TIMEOUT_MS);
  try {
    // Do NOT follow redirects automatically: Google Apps Script may redirect to
    // script.googleusercontent.com and we must not retransmit the secret.
    const resp = await fetch(gasUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json; charset=utf-8" },
      body: JSON.stringify(payload),
      redirect: "manual",
      signal: controller.signal,
    });

    // Handle GAS redirect (302/303) to googleusercontent.com.
    let finalResp = resp;
    if (resp.status >= 300 && resp.status < 400) {
      const location = resp.headers.get("Location");
      if (!location) return { ok: false, duplicate: false, error: "gas_redirect_missing_location" };
      let locationUrl: URL;
      try {
        locationUrl = new URL(location);
      } catch {
        return { ok: false, duplicate: false, error: "gas_redirect_invalid_location" };
      }
      const host = locationUrl.hostname.toLowerCase();
      const allowedHost = host === "script.googleusercontent.com" || host === "script.google.com";
      if (!allowedHost) return { ok: false, duplicate: false, error: "gas_redirect_untrusted_host" };

      // Follow redirect WITHOUT the secret-bearing body. Use GET.
      finalResp = await fetch(locationUrl.toString(), {
        method: "GET",
        redirect: "follow",
        signal: controller.signal,
      });
    }

    const text = await finalResp.text();
    let parsed: GasResult | null = null;
    try {
      parsed = JSON.parse(text) as GasResult;
    } catch {
      parsed = null;
    }

    // GAS can return HTTP 200 with an error payload; verify JSON content.
    if (!finalResp.ok) {
      return { ok: false, duplicate: false, error: `gas_http_${finalResp.status}` };
    }
    if (!parsed || typeof parsed !== "object") {
      return { ok: false, duplicate: false, error: "gas_invalid_json" };
    }
    if (parsed.ok === true) {
      if (parsed.id && parsed.id !== payload.requestId) {
        return { ok: false, duplicate: false, error: "gas_id_mismatch" };
      }
      return { ok: true, duplicate: parsed.duplicate === true };
    }
    return { ok: false, duplicate: parsed.duplicate === true, error: sanitizeForLog(String(parsed.error || "gas_rejected")) };
  } catch (err) {
    const name = err instanceof Error ? err.name : "error";
    if (name === "AbortError") return { ok: false, duplicate: false, error: "gas_timeout" };
    return { ok: false, duplicate: false, error: "gas_network_error" };
  } finally {
    clearTimeout(timeout);
  }
}

async function sendOptionalEmail(env: Env, data: { name: string; email: string; phone: string; subject: string; message: string; language: string; source: string; requestId: string }): Promise<void> {
  if (!env.RESEND_API_KEY || !env.CONTACT_TO_EMAIL) return;
  const safe = (v: string) => v.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c] || c));
  const html = `<!doctype html><html><body style="font-family:sans-serif;color:#1f3550">
    <h2 style="color:#1f3550">Nouveau message du site web</h2>
    <p><strong>Nom:</strong> ${safe(data.name)}</p>
    <p><strong>Société:</strong> -</p>
    <p><strong>Email:</strong> ${safe(data.email)}</p>
    <p><strong>Téléphone:</strong> ${safe(data.phone || "-")}</p>
    <p><strong>Sujet:</strong> ${safe(data.subject || "-")}</p>
    <p><strong>Langue:</strong> ${safe(data.language)}</p>
    <p><strong>Source:</strong> ${safe(data.source)}</p>
    <p><strong>Request ID:</strong> ${safe(data.requestId)}</p>
    <hr />
    <p style="white-space:pre-wrap">${safe(data.message)}</p>
  </body></html>`;

  try {
    await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: env.CONTACT_FROM_EMAIL || "DP Services Contact Center <no-reply@dpservices.eu>",
        to: [env.CONTACT_TO_EMAIL],
        reply_to: data.email,
        subject: `Website contact (${data.language}): ${data.subject || "contact"}`,
        html,
      }),
    });
  } catch {
    // Best-effort notification only; GAS/Sheets record is the source of truth.
  }
}

export const onRequestPost: PagesFunction<Env> = async ({ request, env }) => {
  const origin = request.headers.get("Origin");
  const cors = corsHeaders(origin, env);

  if (origin && !isAllowedOrigin(origin, env)) {
    return json({ ok: false, error: "origin_not_allowed" }, 403, cors);
  }

  const ip = getClientIp(request);
  if (isRateLimited(ip)) {
    return json({ ok: false, error: "rate_limited" }, 429, cors);
  }

  const body = await readJsonBody(request);
  if (!body) {
    return json({ ok: false, error: "invalid_request" }, 400, cors);
  }

  // Honeypot: silently accept but do nothing.
  if (clean(body.website, 200)) {
    return json({ ok: true, id: clean(body.requestId, 64) || "ignored", duplicate: false }, 200, cors);
  }

  const name = clean(body.name, MAX_NAME);
  const company = clean(body.company, MAX_COMPANY);
  const email = clean(body.email, MAX_EMAIL).toLowerCase();
  const phone = clean(body.phone, MAX_PHONE);
  const subject = clean(body.subject, MAX_SUBJECT);
  const message = clean(body.message, MAX_MESSAGE);
  const language = clean(body.language, 5).toLowerCase();
  const source = clean(body.source, MAX_SOURCE) || "/";
  const requestId = clean(body.requestId, 64);

  if (!name || name.length < 2) return json({ ok: false, error: "invalid_name" }, 400, cors);
  if (!EMAIL_RE.test(email)) return json({ ok: false, error: "invalid_email" }, 400, cors);
  if (!message || message.length < 10) return json({ ok: false, error: "invalid_message" }, 400, cors);
  if (!LANGS.has(language)) return json({ ok: false, error: "invalid_language" }, 400, cors);
  if (!UUID_RE.test(requestId)) return json({ ok: false, error: "invalid_request_id" }, 400, cors);
  if (subject && !SUBJECTS.has(subject)) return json({ ok: false, error: "invalid_subject" }, 400, cors);
  if (phone.length > MAX_PHONE) return json({ ok: false, error: "invalid_phone" }, 400, cors);
  if (company.length > MAX_COMPANY) return json({ ok: false, error: "invalid_company" }, 400, cors);

  // Turnstile verification (kept server-side).
  if (env.TURNSTILE_SECRET_KEY) {
    const token = clean(body["cf-turnstile-response"], 4096);
    if (!token) return json({ ok: false, error: "turnstile_required" }, 400, cors);
    const turnstileOk = await verifyTurnstile(token, env.TURNSTILE_SECRET_KEY, ip);
    if (!turnstileOk) return json({ ok: false, error: "turnstile_failed" }, 400, cors);
  }

  const gasUrl = clean(env.GAS_CONTACT_URL, 500);
  const gasSecret = env.GAS_CONTACT_SECRET || "";
  if (!gasUrl || !gasSecret) {
    return json({ ok: false, error: "server_not_configured" }, 500, cors);
  }

  const payload = {
    apiSecret: gasSecret,
    requestId,
    name,
    company,
    email,
    phone,
    subject,
    message,
    language,
    source,
  };

  const gasResult = await forwardToGas(payload, gasUrl);
  if (!gasResult.ok) {
    const status = gasResult.error === "gas_timeout" ? 504 : 502;
    return json({ ok: false, id: requestId, error: gasResult.error || "gas_error" }, status, cors);
  }

  // Optional email notification (best-effort, does not fake GAS success/failure).
  await sendOptionalEmail(env, { name, email, phone, subject, message, language, source, requestId });

  return json({ ok: true, id: requestId, duplicate: gasResult.duplicate }, 200, cors);
};

export const onRequest: PagesFunction<Env> = async ({ request, env }) => {
  const origin = request.headers.get("Origin");
  const cors = corsHeaders(origin, env);
  if (request.method === "OPTIONS") {
    return new Response(null, { status: 204, headers: cors });
  }
  if (request.method !== "POST") {
    return json({ ok: false, error: "method_not_allowed" }, 405, cors);
  }
  return json({ ok: false, error: "method_not_allowed" }, 405, cors);
};
