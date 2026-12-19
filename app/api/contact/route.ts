import { NextResponse } from "next/server";

// Server-only: the upstream address and the shared key never reach the browser bundle.
const UPSTREAM_URL =
  process.env.CONTACT_API_URL ?? "https://dr-foy-contact-api.vercel.app/api/contact";
const UPSTREAM_KEY = process.env.CONTACT_API_SECRET ?? "";

const GENERIC_ERROR = "We couldn't send your message. Please try again.";
const MAX_BODY_BYTES = 20_000;
const LIMITS = { name: 100, email: 254, inquiryType: 60, message: 5000 } as const;

const fail = (status: number) => NextResponse.json({ success: false, error: GENERIC_ERROR }, { status });

const IP_PATTERN = /^(?:\d{1,3}(?:\.\d{1,3}){3}|[0-9a-f:]{2,39})$/i;

/**
 * The visitor's address, taken only from headers the host sets itself.
 * The leftmost x-forwarded-for entry is never used: a visitor can write it.
 */
function visitorAddress(request: Request) {
  const candidates = [
    request.headers.get("x-vercel-forwarded-for")?.split(",")[0],
    request.headers.get("x-real-ip"),
    // The rightmost entry is the one added by the host's own proxy.
    request.headers.get("x-forwarded-for")?.split(",").pop()
  ];
  for (const value of candidates) {
    const ip = value?.trim();
    if (ip && IP_PATTERN.test(ip)) return ip;
  }
  return "";
}

export async function POST(request: Request) {
  const raw = await request.text().catch(() => "");
  if (!raw || raw.length > MAX_BODY_BYTES) return fail(400);

  let body: Record<string, unknown>;
  try {
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return fail(400);
    body = parsed as Record<string, unknown>;
  } catch {
    return fail(400);
  }

  const field = (key: string) => (typeof body[key] === "string" ? (body[key] as string).trim() : "");

  // Honeypot: people never see this field. Bots that fill it get a quiet success.
  if (field("website")) return NextResponse.json({ success: true });

  const payload = {
    name: field("name"),
    email: field("email"),
    message: field("message"),
    inquiryType: field("inquiryType")
  };
  if (!payload.name || !payload.email || !payload.message) return fail(400);
  if ((Object.keys(LIMITS) as (keyof typeof LIMITS)[]).some((key) => payload[key].length > LIMITS[key])) {
    return fail(400);
  }

  const headers: Record<string, string> = { "Content-Type": "application/json" };
  if (UPSTREAM_KEY) headers["x-contact-key"] = UPSTREAM_KEY;
  const visitor = visitorAddress(request);
  if (visitor) headers["x-client-ip"] = visitor;

  try {
    const upstream = await fetch(UPSTREAM_URL, {
      method: "POST",
      headers,
      body: JSON.stringify(payload),
      cache: "no-store"
    });
    const data = await upstream.json().catch(() => null);

    if (!upstream.ok || !data?.success) {
      console.error("[contact] upstream rejected submission", upstream.status, data?.code);
      return fail(upstream.status === 429 ? 429 : 502);
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("[contact] upstream request failed", error);
    return fail(502);
  }
}
