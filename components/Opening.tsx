"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

const CUT = [0.76, 0, 0.24, 1] as const;
const SETTLE = [0.22, 1, 0.36, 1] as const;
const LINES = ["A physician.", "A strategist.", "A builder."] as const;
const LINE_MS = 520;
const SEEN_KEY = "macfoy-opening-seen";

/** Tell the page the opening has finished so the hero can begin. */
function markReady() {
  document.documentElement.dataset.ready = "true";
  window.dispatchEvent(new Event("site:ready"));
}

function pad(n: number) {
  return String(n).padStart(2, "0");
}

/**
 * Opening titles, once per visit: three lines, then the name, while a timecode
 * runs as the loading indicator. The frame then splits open like a letterbox.
 */
export default function Opening() {
  const [phase, setPhase] = useState<"lines" | "name" | "open" | "done">("lines");
  const [line, setLine] = useState(0);
  const [frames, setFrames] = useState(0);
  const [progress, setProgress] = useState(0);
  const loaded = useRef(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let seen = false;
    try {
      seen = sessionStorage.getItem(SEEN_KEY) === "1";
    } catch {
      /* storage blocked: play the opening */
    }
    if (reduce || seen) {
      setPhase("done");
      markReady();
      return;
    }

    document.documentElement.style.overflow = "hidden";
    const onLoad = () => (loaded.current = true);
    if (document.readyState === "complete") onLoad();
    else window.addEventListener("load", onLoad, { once: true });

    // Timecode at 24 frames a second; progress follows real loading, capped by time.
    const started = performance.now();
    let raf = 0;
    const tick = (now: number) => {
      const elapsed = Math.max(0, now - started);
      setFrames(Math.floor((elapsed / 1000) * 24));
      const timeShare = Math.min(1, elapsed / 2600);
      setProgress(loaded.current ? timeShare : Math.min(timeShare, 0.86));
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);

    const timers: ReturnType<typeof setTimeout>[] = [];
    LINES.forEach((_, i) => timers.push(setTimeout(() => setLine(i), i * LINE_MS)));
    timers.push(setTimeout(() => setPhase("name"), LINES.length * LINE_MS));

    // Open when the page has loaded and the name has had its moment (at most 3.6 s).
    const minEnd = LINES.length * LINE_MS + 1300;
    const tryOpen = () => {
      const elapsed = performance.now() - started;
      if ((loaded.current && elapsed >= minEnd) || elapsed > 3600) {
        setProgress(1);
        setPhase("open");
        markReady();
        try {
          sessionStorage.setItem(SEEN_KEY, "1");
        } catch {
          /* ignore */
        }
        timers.push(setTimeout(() => {
          setPhase("done");
          document.documentElement.style.overflow = "";
          cancelAnimationFrame(raf);
        }, 1100));
      } else {
        timers.push(setTimeout(tryOpen, 120));
      }
    };
    timers.push(setTimeout(tryOpen, minEnd));

    return () => {
      timers.forEach(clearTimeout);
      cancelAnimationFrame(raf);
      document.documentElement.style.overflow = "";
      window.removeEventListener("load", onLoad);
    };
  }, []);

  if (phase === "done") return null;

  const opening = phase === "open";
  const seconds = Math.floor(frames / 24);
  const timecode = `00:00:${pad(seconds)}:${pad(frames % 24)}`;

  return (
    <div className="fixed inset-0 z-[200]" aria-hidden>
      {/* The two halves of the frame: they part to reveal the page. */}
      <motion.div
        className="absolute inset-x-0 top-0 h-1/2 bg-black"
        animate={opening ? { y: "-100%" } : { y: 0 }}
        transition={{ duration: 1, ease: CUT }}
      />
      <motion.div
        className="absolute inset-x-0 bottom-0 h-1/2 bg-black"
        animate={opening ? { y: "100%" } : { y: 0 }}
        transition={{ duration: 1, ease: CUT }}
      />

      <motion.div
        className="absolute inset-0 flex items-center justify-center"
        animate={opening ? { opacity: 0, scale: 1.06 } : { opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: CUT }}
      >
        <AnimatePresence mode="wait">
          {phase === "lines" ? (
            <motion.p
              key={line}
              className="font-serif text-[clamp(2rem,5vw,4rem)] text-white"
              initial={{ opacity: 0, y: 14, filter: "blur(6px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 0.32, ease: SETTLE } }}
              exit={{ opacity: 0, y: -10, filter: "blur(6px)", transition: { duration: 0.18, ease: CUT } }}
            >
              {LINES[line]}
            </motion.p>
          ) : (
            <motion.div
              key="name"
              className="text-center"
              initial={{ opacity: 1 }}
              animate={{ opacity: 1 }}
            >
              <motion.p
                className="title text-[clamp(3.5rem,13vw,13rem)] text-white"
                initial={{ clipPath: "inset(0 50% 0 50%)", letterSpacing: "0.12em" }}
                animate={{
                  clipPath: "inset(0 0% 0 0%)",
                  letterSpacing: "-0.005em",
                  transition: { duration: 1.1, ease: CUT }
                }}
              >
                <span className="block">Dr. Tochukwu</span>
                <span className="block">Macfoy</span>
              </motion.p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Timecode and progress: the real loading indicator. */}
      <motion.div
        className="gutter absolute inset-x-0 bottom-0 pb-6"
        animate={{ opacity: opening ? 0 : 1 }}
        transition={{ duration: 0.25 }}
      >
        <div className="flex items-end justify-between text-white/60">
          <span className="credit">Dr. Foy</span>
          <span className="credit tabular-nums">{timecode}</span>
        </div>
        <div className="mt-3 h-px w-full bg-white/15">
          <div className="h-full origin-left bg-white" style={{ transform: `scaleX(${progress})` }} />
        </div>
      </motion.div>
    </div>
  );
}
