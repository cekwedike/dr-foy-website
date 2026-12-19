"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useReduceMotion } from "@/components/motion/useReduceMotion";
import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";
import { meetingTypes, type MeetingTypeId } from "@/app/data/booking";

const SETTLE = [0.22, 1, 0.36, 1] as const;
const WEEKDAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

type Step = "pick" | "details" | "sent";
type Load = "loading" | "ready" | "error";

// --- Date helpers, all in the visitor's own time zone -------------------------
function dayKey(iso: string, timeZone: string) {
  return new Intl.DateTimeFormat("en-CA", { timeZone, year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date(iso));
}
function timeLabel(iso: string, timeZone: string) {
  return new Intl.DateTimeFormat("en-GB", { timeZone, hour: "2-digit", minute: "2-digit", hourCycle: "h23" }).format(new Date(iso));
}
function longDay(key: string) {
  const [y, m, d] = key.split("-").map(Number);
  return new Intl.DateTimeFormat("en-GB", { timeZone: "UTC", weekday: "long", day: "numeric", month: "long" }).format(new Date(Date.UTC(y, m - 1, d)));
}
function shortDay(key: string) {
  const [y, m, d] = key.split("-").map(Number);
  return new Intl.DateTimeFormat("en-GB", { timeZone: "UTC", weekday: "short", day: "numeric", month: "short" }).format(new Date(Date.UTC(y, m - 1, d)));
}
function monthTitle(year: number, month: number) {
  return new Intl.DateTimeFormat("en-GB", { timeZone: "UTC", month: "long", year: "numeric" }).format(new Date(Date.UTC(year, month, 1)));
}
const pad = (n: number) => String(n).padStart(2, "0");
const keyOf = (y: number, m: number, d: number) => `${y}-${pad(m + 1)}-${pad(d)}`;
const placeOf = (timeZone: string) => timeZone.split("/").pop()!.replace(/_/g, " ");

export default function BookingScreen({ initialType }: { initialType: MeetingTypeId }) {
  const reduce = useReduceMotion();
  const [timeZone, setTimeZone] = useState("Africa/Lagos");
  const [typeId, setTypeId] = useState<MeetingTypeId>(initialType);
  const [slots, setSlots] = useState<Partial<Record<MeetingTypeId, string[]>>>({});
  const [load, setLoad] = useState<Load>("loading");
  const [view, setView] = useState<{ year: number; month: number } | null>(null);
  const [day, setDay] = useState<string | null>(null);
  const [slot, setSlot] = useState<string | null>(null);
  const [step, setStep] = useState<Step>("pick");
  const [notice, setNotice] = useState("");
  const [values, setValues] = useState({ name: "", email: "", organisation: "", message: "" });
  const [sending, setSending] = useState(false);
  const [sentName, setSentName] = useState("");
  const honeypot = useRef<HTMLInputElement>(null);
  const top = useRef<HTMLElement>(null);

  const type = meetingTypes.find((t) => t.id === typeId)!;

  useEffect(() => {
    setTimeZone(Intl.DateTimeFormat().resolvedOptions().timeZone || "Africa/Lagos");
  }, []);

  const fetchSlots = useCallback(async (id: MeetingTypeId, force = false) => {
    if (!force && slots[id]) {
      setLoad("ready");
      return;
    }
    setLoad("loading");
    try {
      const response = await fetch(`/api/booking/availability?type=${id}`, { cache: "no-store" });
      const data = await response.json().catch(() => null);
      if (!response.ok || !data?.success) throw new Error("load failed");
      setSlots((current) => ({ ...current, [id]: data.slots as string[] }));
      setLoad("ready");
    } catch {
      setLoad("error");
    }
  }, [slots]);

  useEffect(() => {
    fetchSlots(typeId);
    // Only refetch when the meeting type changes.
  }, [typeId]);

  // Open times grouped by the visitor's own calendar day.
  const byDay = useMemo(() => {
    const groups = new Map<string, string[]>();
    for (const iso of slots[typeId] ?? []) {
      const key = dayKey(iso, timeZone);
      groups.set(key, [...(groups.get(key) ?? []), iso]);
    }
    return groups;
  }, [slots, typeId, timeZone]);
  const days = useMemo(() => [...byDay.keys()].sort(), [byDay]);

  // Land on the first open day whenever the list of open days changes.
  useEffect(() => {
    if (load !== "ready") return;
    const first = days[0];
    if (!first) {
      setView(null);
      setDay(null);
      return;
    }
    setDay((current) => (current && byDay.has(current) ? current : first));
    setView((current) => {
      if (current) return current;
      const [y, m] = first.split("-").map(Number);
      return { year: y, month: m - 1 };
    });
  }, [days, byDay, load]);

  useEffect(() => {
    if (slot && !(slots[typeId] ?? []).includes(slot)) setSlot(null);
  }, [slots, typeId, slot]);

  const monthBounds = useMemo(() => {
    if (!days.length) return null;
    const [fy, fm] = days[0].split("-").map(Number);
    const [ly, lm] = days[days.length - 1].split("-").map(Number);
    return { first: fy * 12 + fm - 1, last: ly * 12 + lm - 1 };
  }, [days]);

  const grid = useMemo(() => {
    if (!view) return [];
    const firstWeekday = (new Date(Date.UTC(view.year, view.month, 1)).getUTCDay() + 6) % 7;
    const count = new Date(Date.UTC(view.year, view.month + 1, 0)).getUTCDate();
    return [...Array(firstWeekday).fill(null), ...Array.from({ length: count }, (_, i) => i + 1)] as (number | null)[];
  }, [view]);

  const shiftMonth = (delta: number) => {
    if (!view) return;
    const index = view.year * 12 + view.month + delta;
    setView({ year: Math.floor(index / 12), month: index % 12 });
  };

  const chooseType = (id: MeetingTypeId) => {
    if (id === typeId) return;
    setTypeId(id);
    setSlot(null);
    setDay(null);
    setView(null);
    setNotice("");
  };

  const summary = slot
    ? `${type.label}, ${longDay(dayKey(slot, timeZone))}, ${timeLabel(slot, timeZone)} to ${timeLabel(
        new Date(Date.parse(slot) + type.minutes * 60_000).toISOString(),
        timeZone
      )}`
    : "";

  const goTo = (next: Step) => {
    setStep(next);
    top.current?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
  };

  const submit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!slot || sending) return;
    setSending(true);
    setNotice("");
    try {
      const response = await fetch("/api/booking", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          type: typeId,
          start: slot,
          ...values,
          timeZone,
          website: honeypot.current?.value ?? ""
        })
      });
      const data = await response.json().catch(() => null);
      if (response.ok && data?.success) {
        setSentName(values.name.trim().split(/\s+/)[0] ?? "");
        goTo("sent");
        return;
      }
      if (data?.code === "slot_taken") {
        setNotice("That time was just taken. Please choose another.");
        setSlot(null);
        await fetchSlots(typeId, true);
        goTo("pick");
        return;
      }
      setNotice("Your request couldn't be sent. Please try again.");
    } catch {
      setNotice("Your request couldn't be sent. Please try again.");
    } finally {
      setSending(false);
    }
  };

  const swap = {
    initial: reduce ? false : { opacity: 0, y: 16 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.35, ease: SETTLE } },
    exit: reduce ? undefined : { opacity: 0, y: -10, transition: { duration: 0.22, ease: SETTLE } }
  } as const;

  const fieldClass =
    "mt-2 w-full border-0 border-b border-white/40 bg-transparent px-0 py-3 text-lg text-white outline-none transition-colors placeholder:text-white/35 focus:border-white focus:ring-0";

  if (step === "sent" && slot) {
    return (
      <section ref={top} className="grid min-h-[100svh] bg-black md:grid-cols-12">
        <div className="relative h-[40svh] md:col-span-5 md:h-auto">
          <Image src="/images/dr-foy.jpg" alt="Dr. Foy laughing, leaning on a table" fill sizes="(max-width: 767px) 100vw, 42vw" className="graded object-cover object-[50%_22%]" />
        </div>
        <motion.div {...swap} className="gutter flex flex-col justify-center py-16 md:col-span-7 lg:px-[clamp(3rem,6vw,7rem)]">
          <h1 className="title text-[clamp(3.25rem,7vw,7rem)]" aria-live="polite">
            Request sent{sentName ? `, ${sentName}` : ""}.
          </h1>
          <p className="mt-6 max-w-[46ch] text-lg leading-relaxed text-white/85">
            {summary} ({placeOf(timeZone)} time) is held for you. You&apos;ll get an email when his team confirms, with the video link.
          </p>
          <Link href="/" className="btn btn-ghost mt-10 self-start">
            Back to home
          </Link>
        </motion.div>
      </section>
    );
  }

  return (
    <section ref={top} aria-labelledby="book-heading" className="gutter min-h-[100svh] bg-black pb-28 pt-28 md:pb-12 md:pt-28">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <h1 id="book-heading" className="title text-[clamp(3rem,6vw,5.5rem)]">
          Book Dr. Foy
        </h1>
        <Link href="/contact" className="line-link mb-2 text-[0.9375rem] font-semibold">
          Send a message instead
        </Link>
      </div>

      {notice ? (
        <p role="alert" className="mt-6 border-l-2 border-white pl-4 text-base">
          {notice}
        </p>
      ) : null}

      <div className="mt-8 grid grid-cols-[minmax(0,1fr)] gap-10 lg:grid-cols-[1fr_1.25fr_0.8fr] lg:gap-12">
        {/* Meeting types: a sideways row on phones, a list from large screens */}
        <div>
          {step === "pick" ? (
            <div role="radiogroup" aria-label="Meeting type" className="-mx-[var(--gutter)] flex snap-x gap-3 overflow-x-auto px-[var(--gutter)] pb-2 lg:mx-0 lg:block lg:overflow-visible lg:px-0 lg:pb-0">
              {meetingTypes.map((item) => {
                const on = item.id === typeId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="radio"
                    aria-checked={on}
                    onClick={() => chooseType(item.id)}
                    className={`shrink-0 snap-start border px-4 py-3 text-left transition-colors duration-200 lg:block lg:w-full lg:border-0 lg:border-b lg:border-white/15 lg:px-0 lg:py-4 ${
                      on ? "border-white bg-white text-black lg:bg-transparent lg:pl-4 lg:text-white lg:shadow-[inset_2px_0_0_#fff]" : "border-white/30 text-white/80 hover:text-white"
                    }`}
                  >
                    <span className="block text-[0.9375rem] font-semibold lg:text-lg">{item.label}</span>
                    <span className={`mt-0.5 block text-sm ${on ? "opacity-70" : "text-white/50"}`}>{item.minutes} min video call</span>
                    <span className="mt-2 hidden max-w-[30ch] text-sm leading-snug text-white/55 lg:block">{on ? item.detail : null}</span>
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="border-l-2 border-white pl-4">
              <p className="text-lg font-semibold">{type.label}</p>
              <p className="mt-1 text-white/70">{summary.replace(`${type.label}, `, "")}</p>
              <p className="mt-1 text-sm text-white/50">{placeOf(timeZone)} time</p>
              <button type="button" onClick={() => goTo("pick")} className="line-link mt-5 text-[0.9375rem] font-semibold">
                Change time
              </button>
            </div>
          )}
        </div>

        <AnimatePresence mode="wait" initial={false}>
          {step === "pick" ? (
            <motion.div key="pick" {...swap} className="grid min-w-0 grid-cols-[minmax(0,1fr)] gap-10 lg:col-span-2 lg:grid-cols-[1.25fr_0.8fr] lg:gap-12">
              {/* The month */}
              <div aria-busy={load === "loading"}>
                {load === "error" ? (
                  <div>
                    <p className="text-lg">Times couldn&apos;t be loaded.</p>
                    <button type="button" onClick={() => fetchSlots(typeId, true)} className="btn btn-ghost mt-6">
                      Try again
                    </button>
                  </div>
                ) : load === "ready" && !days.length ? (
                  <div>
                    <p className="text-lg">No open times in the next six weeks.</p>
                    <Link href="/contact" className="btn btn-ghost mt-6">
                      Send a message instead
                    </Link>
                  </div>
                ) : (
                  <>
                    <div className="flex items-center justify-between">
                      <button
                        type="button"
                        aria-label="Previous month"
                        disabled={!view || !monthBounds || view.year * 12 + view.month <= monthBounds.first}
                        onClick={() => shiftMonth(-1)}
                        className="grid h-10 w-10 place-items-center border border-white/30 transition-colors hover:border-white disabled:opacity-25"
                      >
                        <FiArrowLeft aria-hidden />
                      </button>
                      <p className="text-lg font-semibold" aria-live="polite">
                        {view ? monthTitle(view.year, view.month) : "Loading times"}
                      </p>
                      <button
                        type="button"
                        aria-label="Next month"
                        disabled={!view || !monthBounds || view.year * 12 + view.month >= monthBounds.last}
                        onClick={() => shiftMonth(1)}
                        className="grid h-10 w-10 place-items-center border border-white/30 transition-colors hover:border-white disabled:opacity-25"
                      >
                        <FiArrowRight aria-hidden />
                      </button>
                    </div>
                    <div className="mt-5 grid grid-cols-7 gap-1 text-center">
                      {WEEKDAYS.map((name) => (
                        <span key={name} className="pb-2 text-xs font-semibold text-white/45">
                          {name}
                        </span>
                      ))}
                      {grid.map((date, i) => {
                        if (!date || !view) return <span key={`blank-${i}`} />;
                        const key = keyOf(view.year, view.month, date);
                        const open = byDay.has(key);
                        const on = key === day;
                        return (
                          <button
                            key={key}
                            type="button"
                            disabled={!open}
                            aria-pressed={on}
                            aria-label={`${longDay(key)}${open ? "" : ", no open times"}`}
                            onClick={() => {
                              setDay(key);
                              setSlot(null);
                            }}
                            className={`aspect-square text-[0.9375rem] transition-colors duration-150 sm:aspect-auto sm:py-2.5 ${
                              on ? "bg-white font-bold text-black" : open ? "font-semibold text-white hover:bg-white/15" : "text-white/20"
                            }`}
                          >
                            {date}
                          </button>
                        );
                      })}
                    </div>
                    {load === "loading" ? <p className="mt-4 text-sm text-white/50">Loading times</p> : null}
                  </>
                )}
              </div>

              {/* The times */}
              <div>
                {day ? (
                  <>
                    <p className="text-lg font-semibold">{shortDay(day)}</p>
                    <p className="mt-1 text-sm text-white/50">Times in {placeOf(timeZone)}</p>
                    <div className="mt-5 grid grid-cols-3 gap-2 lg:grid-cols-2">
                      {(byDay.get(day) ?? []).map((iso) => {
                        const on = iso === slot;
                        return (
                          <button
                            key={iso}
                            type="button"
                            aria-pressed={on}
                            onClick={() => setSlot(iso)}
                            className={`border py-3 text-[0.9375rem] font-semibold transition-colors duration-150 ${
                              on ? "border-white bg-white text-black" : "border-white/30 hover:border-white"
                            }`}
                          >
                            {timeLabel(iso, timeZone)}
                          </button>
                        );
                      })}
                    </div>
                  </>
                ) : null}
              </div>
            </motion.div>
          ) : (
            <motion.form key="details" {...swap} onSubmit={submit} className="relative lg:col-span-2">
              <div className="grid gap-8 sm:grid-cols-2">
                <label className="block">
                  <span className="text-[0.9375rem] font-medium">Your name</span>
                  <input required name="name" maxLength={100} autoComplete="name" value={values.name} onChange={(e) => setValues((v) => ({ ...v, name: e.target.value }))} className={fieldClass} />
                </label>
                <label className="block">
                  <span className="text-[0.9375rem] font-medium">Email address</span>
                  <input required type="email" name="email" maxLength={254} autoComplete="email" value={values.email} onChange={(e) => setValues((v) => ({ ...v, email: e.target.value }))} className={fieldClass} />
                </label>
              </div>
              <label className="mt-8 block">
                <span className="text-[0.9375rem] font-medium">Organisation (optional)</span>
                <input name="organisation" maxLength={120} autoComplete="organization" value={values.organisation} onChange={(e) => setValues((v) => ({ ...v, organisation: e.target.value }))} className={fieldClass} />
              </label>
              <label className="mt-8 block">
                <span className="text-[0.9375rem] font-medium">What would you like to discuss?</span>
                <textarea required name="message" rows={4} maxLength={3000} value={values.message} onChange={(e) => setValues((v) => ({ ...v, message: e.target.value }))} className={`${fieldClass} resize-y`} />
              </label>
              <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
                <label>
                  Website
                  <input ref={honeypot} type="text" name="website" tabIndex={-1} autoComplete="off" />
                </label>
              </div>
              <div className="mt-10 flex flex-wrap items-center gap-5">
                <button type="submit" disabled={sending} className="btn btn-light disabled:cursor-wait disabled:opacity-60">
                  {sending ? "Sending request" : "Send request"}
                </button>
                <p className="text-[0.9375rem] text-white/60">His team confirms within two working days.</p>
              </div>
            </motion.form>
          )}
        </AnimatePresence>
      </div>

      {/* The choice so far, with the way forward */}
      {step === "pick" ? (
        <div className="fixed inset-x-0 bottom-0 z-40 border-t border-white/15 bg-black/95 backdrop-blur md:static md:z-auto md:mt-8 md:bg-transparent md:backdrop-blur-0">
          <div className="gutter flex items-center justify-between gap-4 py-4 md:px-0">
            <p className="min-w-0 text-[0.9375rem] text-white/80" aria-live="polite">
              {slot ? summary : "Choose a time to continue."}
            </p>
            <button type="button" disabled={!slot} onClick={() => goTo("details")} className="btn btn-light shrink-0 disabled:opacity-35">
              Continue
            </button>
          </div>
        </div>
      ) : null}
    </section>
  );
}
