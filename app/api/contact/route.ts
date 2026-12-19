import { NextResponse } from "next/server";

// Server-only: the upstream address never reaches the browser bundle.
const UPSTREAM_URL =
  process.env.CONTACT_API_URL ?? "https://dr-foy-contact-api.vercel.app/api/contact";

const GENERIC_ERROR = "We couldn't send your message. Please try again.";

export async function POST(request: Request) {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ success: false, error: GENERIC_ERROR }, { status: 400 });
  }

  try {
    const upstream = await fetch(UPSTREAM_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      cache: "no-store"
    });
    const data = await upstream.json().catch(() => null);

    if (!upstream.ok || !data?.success) {
      console.error("[contact] upstream rejected submission", upstream.status, data);
      return NextResponse.json({ success: false, error: GENERIC_ERROR }, { status: 502 });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("[contact] upstream request failed", error);
    return NextResponse.json({ success: false, error: GENERIC_ERROR }, { status: 502 });
  }
}
