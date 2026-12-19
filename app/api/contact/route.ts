import { NextResponse } from "next/server";
import { callService } from "@/app/lib/service";

const GENERIC_ERROR = "We couldn't send your message. Please try again.";
const MAX_BODY_BYTES = 20_000;
const LIMITS = { name: 100, email: 254, inquiryType: 60, message: 5000 } as const;

const fail = (status: number) => NextResponse.json({ success: false, error: GENERIC_ERROR }, { status });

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

  const result = await callService("/api/contact", { method: "POST", body: payload, incoming: request.headers });
  if (!result.ok) {
    console.error("[contact] upstream rejected submission", result.status, result.data?.code);
    return fail(result.status === 429 ? 429 : 502);
  }
  return NextResponse.json({ success: true });
}
