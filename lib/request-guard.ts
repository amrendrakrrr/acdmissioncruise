import { createHmac } from "node:crypto";
import { getPrisma } from "@/lib/prisma";

export class RequestError extends Error {
  constructor(public readonly status: number, message: string) {
    super(message);
  }
}

export function json(data: unknown, status = 200) {
  return Response.json(data, { status, headers: { "Cache-Control": "no-store" } });
}

export async function readObject(request: Request, maxBytes: number): Promise<Record<string, unknown>> {
  const origin = request.headers.get("origin");
  const requestUrl = new URL(request.url);
  const host = request.headers.get("host");
  const scheme = request.headers.get("x-forwarded-proto") ?? requestUrl.protocol.slice(0, -1);
  const browserOrigin = host && (scheme === "http" || scheme === "https") ? `${scheme}://${host}` : requestUrl.origin;
  if (origin && origin !== browserOrigin) throw new RequestError(403, "Please submit from AdmissionCruise.");
  if (request.headers.get("sec-fetch-site") === "cross-site") throw new RequestError(403, "Cross-site requests are unavailable.");
  if (request.headers.get("content-type")?.split(";")[0]?.trim() !== "application/json") {
    throw new RequestError(415, "Send data as JSON.");
  }
  if (Number(request.headers.get("content-length")) > maxBytes) throw new RequestError(413, "This request is too large.");
  const reader = request.body?.getReader();
  if (!reader) throw new RequestError(400, "Please provide request data.");

  const decoder = new TextDecoder();
  let body = "";
  let bytes = 0;
  try {
    for (;;) {
      const { value, done } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > maxBytes) {
        await reader.cancel();
        throw new RequestError(413, "This request is too large.");
      }
      body += decoder.decode(value, { stream: true });
    }
    body += decoder.decode();
    const parsed: unknown = JSON.parse(body);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) throw new Error("Unexpected JSON shape");
    return parsed as Record<string, unknown>;
  } catch (error) {
    if (error instanceof RequestError) throw error;
    throw new RequestError(400, "Please provide valid request data.");
  } finally {
    reader.releaseLock();
  }
}

export const field = (data: Record<string, unknown>, key: string) =>
  typeof data[key] === "string" ? data[key].trim().normalize("NFC") : "";

export function clientKey(request: Request) {
  const ip = process.env.VERCEL ? request.headers.get("x-vercel-forwarded-for")?.split(",")[0]?.trim() : "local";
  return createHmac("sha256", process.env.AC_RATE_LIMIT_SECRET || process.env.DATABASE_URL || "local")
    .update(ip || "unknown").digest("hex");
}

export async function takeQuota(scope: string, identifier: string, limit: number, windowSeconds: number) {
  const key = `${scope}:${identifier}`;
  const [row] = await getPrisma().$queryRaw<{ hits: number }[]>`
    INSERT INTO "RequestQuota" ("key", "hits", "expiresAt")
    VALUES (${key}, 1, now() + (${windowSeconds}::integer * interval '1 second'))
    ON CONFLICT ("key") DO UPDATE SET
      "hits" = CASE WHEN "RequestQuota"."expiresAt" <= now() THEN 1 ELSE "RequestQuota"."hits" + 1 END,
      "expiresAt" = CASE WHEN "RequestQuota"."expiresAt" <= now() THEN EXCLUDED."expiresAt" ELSE "RequestQuota"."expiresAt" END
    WHERE "RequestQuota"."expiresAt" <= now() OR "RequestQuota"."hits" < ${limit}::integer
    RETURNING "hits"
  `;
  if (!row) throw new RequestError(429, "Too many requests. Please try again later.");
}

export function errorResponse(error: unknown, fallback: string) {
  if (error instanceof RequestError) return json({ error: error.message }, error.status);
  return json({ error: fallback }, 503);
}
