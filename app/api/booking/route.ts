import { NextResponse } from "next/server";
import { isMeetingType } from "@/app/data/booking";
import { callService } from "@/app/lib/service";

const MAX_BODY_BYTES = 20_000;
const LIMITS = { name: 100, email: 254, organisation: 120, message: 3000, timeZone: 64 } as const;

const fail = (status: number, code = "failed") =>
  NextResponse.json({ success: false, code, error: "Your request couldn't be sent. Please try again." }, { status });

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
    type: field("type"),
    start: field("start"),
    name: field("name"),
    email: field("email"),
    organisation: field("organisation"),
    message: field("message"),
    timeZone: field("timeZone")
  };
  if (!isMeetingType(payload.type) || !payload.start || !payload.name || !payload.email || !payload.message) {
    return fail(400);
  }
  if ((Object.keys(LIMITS) as (keyof typeof LIMITS)[]).some((key) => payload[key].length > LIMITS[key])) {
    return fail(400);
  }

  const result = await callService("/api/booking", { method: "POST", body: payload, incoming: request.headers });
  if (!result.ok) {
    console.error("[booking] request failed", result.status, result.data?.code);
    // A taken slot is the one failure the visitor can act on.
    if (result.status === 409) return fail(409, "slot_taken");
    return fail(result.status === 429 ? 429 : 502);
  }
  return NextResponse.json({ success: true });
}
