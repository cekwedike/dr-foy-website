import { NextResponse } from "next/server";
import { callService } from "@/app/lib/service";

// The confirm page posts here. The approve or decline happens only on this POST,
// never when a link is opened, so email scanners that open links change nothing.
export async function POST(request: Request) {
  const form = await request.formData().catch(() => null);
  const token = typeof form?.get("t") === "string" ? (form!.get("t") as string) : "";
  const back = new URL("/book/decision", request.url);

  if (!token || token.length > 800) {
    back.searchParams.set("result", "invalid");
    return NextResponse.redirect(back, 303);
  }

  const result = await callService("/api/booking-decision", { method: "POST", body: { t: token }, incoming: request.headers });
  const state = result.ok ? String(result.data?.state ?? "") : "";
  back.searchParams.set(
    "result",
    state === "approved" || state === "declined" || state === "closed" ? state : result.status === 400 ? "invalid" : "error"
  );
  return NextResponse.redirect(back, 303);
}
