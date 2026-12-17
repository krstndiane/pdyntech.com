import "server-only";
import { site } from "@/content/site";
import type { ContactResponse } from "@/lib/contact-contract";
import { contactSchema, toFieldErrors } from "./contact-schema";
import { sendContactEmail } from "./email";
import { contactRateLimiter, getClientIp } from "./rate-limit";

/** Room for the longest valid message in multi-byte text, plus JSON overhead. */
const MAX_BODY_BYTES = 32 * 1024;

function reply(status: number, body: ContactResponse, headers?: HeadersInit): Response {
  return Response.json(body, { status, headers });
}

/** Reads the body as text, or returns null once it passes the size cap. */
async function readCappedBody(request: Request): Promise<string | null> {
  if (Number(request.headers.get("content-length")) > MAX_BODY_BYTES) return null;
  if (!request.body) return "";

  // Content-Length can be missing or wrong, so count the bytes too.
  const reader = request.body.getReader();
  const decoder = new TextDecoder();
  let text = "";
  let bytes = 0;
  for (;;) {
    const { done, value } = await reader.read();
    if (done) return text + decoder.decode();
    bytes += value.byteLength;
    if (bytes > MAX_BODY_BYTES) {
      await reader.cancel();
      return null;
    }
    text += decoder.decode(value, { stream: true });
  }
}

function parseJson(text: string): unknown {
  try {
    return JSON.parse(text);
  } catch {
    return undefined;
  }
}

export async function handleContactRequest(request: Request): Promise<Response> {
  const limit = await contactRateLimiter.hit(getClientIp(request.headers));
  if (!limit.allowed) {
    return reply(
      429,
      { ok: false, error: "Too many messages. Please try again in a few minutes." },
      { "Retry-After": String(limit.retryAfterSeconds) },
    );
  }

  // The contract has one client-error status, so these are 400s, not 415 or 413.
  const mediaType = request.headers.get("content-type")?.split(";")[0].trim().toLowerCase();
  if (mediaType !== "application/json") {
    return reply(400, { ok: false, error: "Send the message as JSON." });
  }

  const text = await readCappedBody(request);
  if (text === null) {
    return reply(400, { ok: false, error: "That message is too long." });
  }

  const body = parseJson(text);
  if (typeof body !== "object" || body === null) {
    return reply(400, { ok: false, error: "We couldn't read that message." });
  }

  // Honeypot: look successful so bots don't learn to leave it empty.
  if ("company" in body && body.company) {
    return reply(200, { ok: true });
  }

  const result = contactSchema.safeParse(body);
  if (!result.success) {
    return reply(400, {
      ok: false,
      error: "Please check the form and try again.",
      fieldErrors: toFieldErrors(result.error),
    });
  }

  try {
    await sendContactEmail(result.data);
  } catch (error) {
    console.error("[contact] send failed:", error instanceof Error ? error.message : error);
    return reply(500, {
      ok: false,
      error: `We couldn't send your message. Please try again, or email ${site.email}.`,
    });
  }

  return reply(200, { ok: true });
}
