// Server-only module: import it from route handlers and server components alone.
// The separate service that sends email and handles bookings. Server-only: its
// address and the shared key never reach the browser bundle.
const CONTACT_URL = process.env.CONTACT_API_URL ?? "https://dr-foy-contact-api.vercel.app/api/contact";
const ORIGIN = new URL(CONTACT_URL).origin;
const KEY = process.env.CONTACT_API_SECRET ?? "";

export const serviceUrl = (path: string) => (path === "/api/contact" ? CONTACT_URL : `${ORIGIN}${path}`);

const IP_PATTERN = /^(?:\d{1,3}(?:\.\d{1,3}){3}|[0-9a-f:]{2,39})$/i;

/**
 * The visitor's address, taken only from headers the host sets itself.
 * The leftmost x-forwarded-for entry is never used: a visitor can write it.
 */
export function visitorAddress(headers: Headers) {
  const candidates = [
    headers.get("x-vercel-forwarded-for")?.split(",")[0],
    headers.get("x-real-ip"),
    // The rightmost entry is the one added by the host's own proxy.
    headers.get("x-forwarded-for")?.split(",").pop()
  ];
  for (const value of candidates) {
    const ip = value?.trim();
    if (ip && IP_PATTERN.test(ip)) return ip;
  }
  return "";
}

/** Headers for a call to the service: the shared key and the visitor's address. */
export function serviceHeaders(incoming: Headers | null, json = true) {
  const headers: Record<string, string> = {};
  if (json) headers["Content-Type"] = "application/json";
  if (KEY) headers["x-contact-key"] = KEY;
  const visitor = incoming ? visitorAddress(incoming) : "";
  if (visitor) headers["x-client-ip"] = visitor;
  return headers;
}

/** Calls the service and returns its JSON (or null), never throwing. */
export async function callService(
  path: string,
  init: { method?: string; body?: unknown; incoming?: Headers | null; query?: Record<string, string> } = {}
) {
  const url = new URL(serviceUrl(path));
  for (const [key, value] of Object.entries(init.query ?? {})) url.searchParams.set(key, value);
  try {
    const response = await fetch(url, {
      method: init.method ?? "GET",
      headers: serviceHeaders(init.incoming ?? null, init.body !== undefined),
      body: init.body !== undefined ? JSON.stringify(init.body) : undefined,
      cache: "no-store"
    });
    const data = await response.json().catch(() => null);
    return { status: response.status, ok: response.ok && Boolean(data?.success), data };
  } catch (error) {
    console.error(`[service] ${path} failed`, error);
    return { status: 502, ok: false, data: null };
  }
}
