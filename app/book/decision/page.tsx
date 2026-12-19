import type { Metadata } from "next";
import Link from "next/link";
import { callService } from "@/app/lib/service";
import { headers } from "next/headers";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Booking request",
  robots: { index: false, follow: false }
};

type Booking = {
  typeLabel: string;
  name: string;
  email: string;
  organisation: string;
  message: string;
  timeZone: string;
  start: string;
  end: string;
};

const RESULTS: Record<string, { title: string; body: string }> = {
  approved: { title: "Approved", body: "The meeting is in the calendar with a video link, and the guest has been sent the invitation." },
  declined: { title: "Declined", body: "The time has been released and the guest has been told, with a link to choose another time." },
  closed: { title: "Already handled", body: "This request has already been approved, declined or released." },
  invalid: { title: "Link not valid", body: "This link has expired or isn't complete. Requests expire after five days." },
  error: { title: "Something went wrong", body: "Nothing was changed. Please try the link from the email again." }
};

function when(start: string, end: string, timeZone: string) {
  const s = new Date(start);
  const e = new Date(end);
  const day = new Intl.DateTimeFormat("en-GB", { timeZone, weekday: "long", day: "numeric", month: "long", year: "numeric" }).format(s);
  const time = new Intl.DateTimeFormat("en-GB", { timeZone, hour: "2-digit", minute: "2-digit", hourCycle: "h23" });
  return `${day}, ${time.format(s)} to ${time.format(e)}`;
}

function Shell({ children }: { children: React.ReactNode }) {
  return (
    <main className="gutter flex min-h-[100svh] items-center bg-black pb-20 pt-32">
      <div className="w-full max-w-[44rem]">{children}</div>
    </main>
  );
}

export default async function DecisionPage({ searchParams }: { searchParams: { t?: string; result?: string } }) {
  const result = searchParams.result;
  if (result) {
    const copy = RESULTS[result] ?? RESULTS.error;
    return (
      <Shell>
        <h1 className="title text-[clamp(3.5rem,9vw,7rem)]">{copy.title}</h1>
        <p className="mt-6 max-w-[48ch] text-lg leading-relaxed text-white/80">{copy.body}</p>
        <Link href="/" className="btn btn-ghost mt-10">
          Back to the site
        </Link>
      </Shell>
    );
  }

  const token = typeof searchParams.t === "string" ? searchParams.t : "";
  const lookup = token
    ? await callService("/api/booking-decision", { query: { t: token }, incoming: headers() })
    : null;
  const state = lookup?.ok ? String(lookup.data?.state ?? "") : "";

  if (!lookup?.ok || state !== "pending") {
    const copy = !lookup?.ok ? (lookup?.status === 400 || !token ? RESULTS.invalid : RESULTS.error) : state === "approved" ? RESULTS.approved : RESULTS.closed;
    return (
      <Shell>
        <h1 className="title text-[clamp(3.5rem,9vw,7rem)]">{copy.title}</h1>
        <p className="mt-6 max-w-[48ch] text-lg leading-relaxed text-white/80">{copy.body}</p>
      </Shell>
    );
  }

  const booking = lookup.data.booking as Booking;
  const approve = lookup.data.action === "approve";

  return (
    <Shell>
      <h1 className="title text-[clamp(3.5rem,9vw,7rem)]">{approve ? "Approve this request?" : "Decline this request?"}</h1>
      <dl className="mt-10 grid grid-cols-[max-content_1fr] gap-x-8 gap-y-3 border-y border-white/20 py-6 text-base">
        <dt className="text-white/55">Meeting</dt>
        <dd>{booking.typeLabel}</dd>
        <dt className="text-white/55">When (Lagos)</dt>
        <dd>{when(booking.start, booking.end, "Africa/Lagos")}</dd>
        <dt className="text-white/55">Name</dt>
        <dd>{booking.name}</dd>
        <dt className="text-white/55">Email</dt>
        <dd>{booking.email}</dd>
        {booking.organisation ? (
          <>
            <dt className="text-white/55">Organisation</dt>
            <dd>{booking.organisation}</dd>
          </>
        ) : null}
        <dt className="text-white/55">Message</dt>
        <dd className="whitespace-pre-line">{booking.message}</dd>
      </dl>
      <form method="post" action="/api/booking/decision" className="mt-10">
        <input type="hidden" name="t" value={token} />
        <button type="submit" className={`btn ${approve ? "btn-light" : "btn-ghost"}`}>
          {approve ? "Approve and send the invitation" : "Decline and tell the guest"}
        </button>
      </form>
    </Shell>
  );
}
