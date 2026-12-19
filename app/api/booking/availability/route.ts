import { NextResponse } from "next/server";
import { isMeetingType } from "@/app/data/booking";
import { callService } from "@/app/lib/service";

export const dynamic = "force-dynamic";

const fail = (status: number) =>
  NextResponse.json({ success: false, error: "Times couldn't be loaded. Please try again." }, { status });

export async function GET(request: Request) {
  const type = new URL(request.url).searchParams.get("type");
  if (!isMeetingType(type)) return fail(400);

  const result = await callService("/api/availability", { query: { type }, incoming: request.headers });
  if (!result.ok || !Array.isArray(result.data?.slots)) {
    console.error("[booking] availability failed", result.status, result.data?.code);
    return fail(result.status === 429 ? 429 : 502);
  }
  return NextResponse.json(
    { success: true, type, slots: result.data.slots as string[] },
    { headers: { "Cache-Control": "no-store" } }
  );
}
