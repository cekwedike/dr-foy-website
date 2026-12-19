"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useReduceMotion } from "@/components/motion/useReduceMotion";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { FiInstagram, FiLinkedin, FiYoutube } from "react-icons/fi";
import { socialLinks } from "@/app/data/siteContent";
import { MaskImage, SplitWords } from "@/components/motion";

/** A clapperboard whose arm snaps shut: the "that's a wrap" moment. */
function Clapper({ reduce }: { reduce: boolean | null }) {
  return (
    <svg viewBox="0 0 120 100" className="h-full w-full" aria-hidden>
      <rect x="6" y="38" width="108" height="58" fill="#fff" />
      <path d="M20 46h80M20 60h56M20 74h68" stroke="#000" strokeWidth="4" />
      <motion.g
        style={{ originX: 0, originY: 1 }}
        initial={reduce ? false : { rotate: -28 }}
        animate={{ rotate: 0, transition: { type: "spring", stiffness: 520, damping: 14, delay: 0.35 } }}
      >
        <rect x="6" y="20" width="108" height="16" fill="#fff" />
        <path d="M22 20l-10 16M46 20l-10 16M70 20l-10 16M94 20l-10 16" stroke="#000" strokeWidth="7" />
      </motion.g>
    </svg>
  );
}

const CONTACT_API_URL = "/api/contact";
const GENERIC_SUBMIT_ERROR = "We couldn't send your message. Check your connection and try again.";

const inquiryTypes = [
  { id: "speaking", label: "Speaking & Keynotes", detail: "Conferences, faith gatherings, corporate events" },
  { id: "advisory", label: "Advisory & Strategy", detail: "Brand, creative economy, and leadership counsel" },
  { id: "media", label: "Media & Press", detail: "Interviews, features, and editorial requests" },
  { id: "general", label: "General Inquiry", detail: "Partnerships, collaborations, everything else" }
] as const;

type InquiryId = (typeof inquiryTypes)[number]["id"];
type SubmitStatus = "idle" | "submitting" | "success" | "error";

const icons = { Instagram: FiInstagram, LinkedIn: FiLinkedin, YouTube: FiYoutube } as const;

const nextSteps = [
  { label: "Landed, not queued", detail: "Your note is already in his inbox. No bot, no holding pattern." },
  { label: "Read personally", detail: "Every message is read by a person. Yours won't be the exception." },
  { label: "A considered reply", detail: "Expect a thoughtful response, usually within two to three days." }
] as const;

const fieldClass =
  "mt-2 block w-full border-0 border-b border-white/30 bg-transparent px-0 py-3 text-lg text-white placeholder:text-white/35 transition-[border-color,box-shadow] duration-200 focus:border-white focus:shadow-[0_1px_0_0_#fff] focus:outline-none focus:ring-0";

export default function ContactPage() {
  const reduce = useReduceMotion();
  const [inquiry, setInquiry] = useState<InquiryId>("speaking");
  const [values, setValues] = useState({ name: "", email: "", message: "" });
  const [status, setStatus] = useState<SubmitStatus>("idle");
  // A field people never see; bots that fill it are dropped on the server.
  const honeypot = useRef<HTMLInputElement>(null);
  const [sent, setSent] = useState<{ name: string; inquiryLabel: string } | null>(null);

  // Links such as /contact?inquiry=media preselect the inquiry type.
  useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get("inquiry");
    const match = inquiryTypes.find((item) => item.id === requested);
    if (match) setInquiry(match.id);
  }, []);

  const handleSubmit = useCallback(
    async (event: React.FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      if (status === "submitting") return;
      setStatus("submitting");

      const inquiryLabel = inquiryTypes.find((item) => item.id === inquiry)?.label ?? "General Inquiry";

      try {
        const response = await fetch(CONTACT_API_URL, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: values.name.trim(),
            email: values.email.trim(),
            message: values.message.trim(),
            inquiryType: inquiryLabel,
            website: honeypot.current?.value ?? ""
          })
        });
        const data = await response.json().catch(() => null);
        if (!response.ok || !data?.success) throw new Error(GENERIC_SUBMIT_ERROR);

        setSent({ name: values.name.trim(), inquiryLabel });
        setStatus("success");
        setValues({ name: "", email: "", message: "" });
        window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
      } catch {
        setStatus("error");
      }
    },
    [status, inquiry, values, reduce]
  );

  const reset = () => {
    setStatus("idle");
    setSent(null);
  };

  const firstName = sent?.name.split(/\s+/)[0] || "there";

  return (
    <main className="grid bg-black md:grid-cols-12">
      {/* Portrait */}
      <div className="relative h-[44svh] min-h-[300px] md:col-span-5 md:h-auto">
        <div className="h-full md:sticky md:top-0 md:h-[100svh]">
          <MaskImage
            src="/images/dr-foy.jpg"
            alt="Dr. Foy laughing, leaning on a table"
            sizes="(max-width: 767px) 100vw, 42vw"
            position="50% 22%"
            priority
            className="h-full w-full"
          />
        </div>
      </div>

      <div className="gutter pb-20 pt-14 md:col-span-7 md:pb-24 md:pt-32 lg:px-[clamp(3.5rem,6vw,7rem)]">
        <AnimatePresence mode="wait" initial={false}>
          {status === "success" && sent ? (
            <motion.section
              key="sent"
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1, transition: { duration: 0.4 } }}
              exit={{ opacity: 0, transition: { duration: 0.25 } }}
              aria-live="polite"
            >
              <motion.div
                initial={reduce ? false : { y: 24, opacity: 0 }}
                animate={{ y: 0, opacity: 1, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } }}
                className="h-20 w-24 sm:h-24 sm:w-28"
              >
                <Clapper reduce={reduce} />
              </motion.div>
              <p className="mt-6 text-xl text-white/70">That&apos;s a wrap.</p>

              <h1 className="title mt-4 text-[clamp(3.5rem,8vw,7rem)]">
                Thank you, {firstName}.
              </h1>
              <p className="mt-6 max-w-[48ch] text-lg leading-relaxed text-white/75">
                Your {sent.inquiryLabel.toLowerCase()} note is on its way. A real person will read what you
                wrote and reply with intention.
              </p>

              <ol className="mt-12 max-w-[48ch] border-t border-white">
                {nextSteps.map((step, index) => (
                  <li key={step.label} className="grid grid-cols-[2.5rem_1fr] gap-x-4 border-b border-white/20 py-6">
                    <span className="title text-[2rem]">{index + 1}</span>
                    <span>
                      <span className="block text-lg font-semibold">{step.label}</span>
                      <span className="mt-1 block text-base text-white/70">{step.detail}</span>
                    </span>
                  </li>
                ))}
              </ol>

              <div className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-4">
                <button type="button" onClick={reset} className="btn btn-light">
                  Send another message
                </button>
                <Link href="/" className="line-link text-[0.9375rem] font-semibold">
                  Back to home
                </Link>
              </div>
            </motion.section>
          ) : (
            <motion.section
              key="form"
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1, transition: { duration: 0.4 } }}
              exit={{ opacity: 0, transition: { duration: 0.25 } }}
            >
              <SplitWords
                as="h1"
                text="Let's build something that lasts."
                onView={false}
                delay={0.7}
                className="title text-[clamp(3.75rem,8vw,7.5rem)]"
              />
              <p className="mt-6 max-w-[46ch] text-lg leading-relaxed text-white/75">
                Tell us what you&apos;re building. Every message is read by a person, and you can expect a
                reply within two to three days.
              </p>

              <form className="relative mt-12 max-w-[42rem]" onSubmit={handleSubmit} noValidate={false}>
                <fieldset>
                  <legend className="text-lg font-semibold">What is this about?</legend>
                  <div className="mt-5 grid gap-3 sm:grid-cols-2">
                    {inquiryTypes.map((item) => (
                      <label key={item.id} className="relative block cursor-pointer">
                        <input
                          type="radio"
                          name="inquiry"
                          value={item.id}
                          checked={inquiry === item.id}
                          onChange={() => setInquiry(item.id)}
                          className="peer sr-only"
                        />
                        <span className="block h-full border border-white/25 p-4 transition-colors duration-200 hover:border-white peer-checked:border-white peer-checked:bg-white peer-checked:text-black peer-focus-visible:outline peer-focus-visible:outline-2 peer-focus-visible:outline-offset-4 peer-focus-visible:outline-white">
                          <span className="title block text-[1.6rem]">{item.label}</span>
                          <span className="mt-1 block text-sm leading-snug opacity-70">{item.detail}</span>
                        </span>
                      </label>
                    ))}
                  </div>
                </fieldset>

                <div className="mt-10 grid gap-8 sm:grid-cols-2">
                  <label className="block">
                    <span className="text-[0.9375rem] font-medium">Your name</span>
                    <input
                      required
                      name="name"
                      maxLength={100}
                      autoComplete="name"
                      value={values.name}
                      onChange={(e) => setValues((v) => ({ ...v, name: e.target.value }))}
                      className={fieldClass}
                    />
                  </label>
                  <label className="block">
                    <span className="text-[0.9375rem] font-medium">Email address</span>
                    <input
                      required
                      type="email"
                      name="email"
                      maxLength={254}
                      autoComplete="email"
                      value={values.email}
                      onChange={(e) => setValues((v) => ({ ...v, email: e.target.value }))}
                      className={fieldClass}
                    />
                  </label>
                </div>

                <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
                  <label>
                    Website
                    <input ref={honeypot} type="text" name="website" tabIndex={-1} autoComplete="off" />
                  </label>
                </div>

                <label className="mt-8 block">
                  <span className="text-[0.9375rem] font-medium">Message</span>
                  <textarea
                    required
                    name="message"
                    maxLength={5000}
                    rows={4}
                    value={values.message}
                    onChange={(e) => setValues((v) => ({ ...v, message: e.target.value }))}
                    placeholder="The event, the date, the audience, or the idea."
                    className={`${fieldClass} resize-y`}
                  />
                </label>

                {status === "error" ? (
                  <p role="alert" className="mt-8 border-l-2 border-white pl-4 text-base">
                    {GENERIC_SUBMIT_ERROR}
                  </p>
                ) : null}

                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="btn btn-light mt-10 w-full disabled:cursor-wait disabled:opacity-60 sm:w-auto"
                >
                  {status === "submitting" ? "Sending your message…" : "Send message"}
                </button>
              </form>

              <div className="mt-14 max-w-[42rem] border-t border-white/20 pt-8">
                <p className="text-base font-semibold">Or find him on</p>
                <ul className="mt-4 flex flex-wrap gap-x-8 gap-y-3">
                  {socialLinks.map((social) => {
                    const Icon = icons[social.label];
                    return (
                      <li key={social.label}>
                        <a
                          href={social.href}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2.5 text-white/75 transition-colors hover:text-white"
                        >
                          <Icon aria-hidden className="h-4 w-4" />
                          {social.label}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </motion.section>
          )}
        </AnimatePresence>
      </div>
    </main>
  );
}
