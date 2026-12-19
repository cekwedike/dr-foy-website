"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useReduceMotion } from "@/components/motion/useReduceMotion";
import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";

/**
 * A row that moves sideways: swipe, drag, trackpad, arrow buttons or keys.
 * It takes no vertical scroll, so a long list never makes the page feel long.
 */
export default function Reel({
  children,
  label,
  className = "",
  trackClassName = "",
  controls = true,
  tone = "dark"
}: {
  children: ReactNode;
  label: string;
  className?: string;
  trackClassName?: string;
  controls?: boolean;
  /** dark: sits on black. light: sits on white. */
  tone?: "dark" | "light";
}) {
  const reduce = useReduceMotion();
  const trackRef = useRef<HTMLDivElement>(null);
  const [atStart, setAtStart] = useState(true);
  const [atEnd, setAtEnd] = useState(false);
  const progress = useMotionValue(0);
  const smooth = useSpring(progress, { stiffness: 200, damping: 30 });
  const drag = useRef<{ x: number; left: number; moved: boolean } | null>(null);

  const update = useCallback(() => {
    const el = trackRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    setAtStart(el.scrollLeft <= 4);
    setAtEnd(el.scrollLeft >= max - 4);
    progress.set(max > 0 ? el.scrollLeft / max : 1);
  }, [progress]);

  useEffect(() => {
    update();
    const el = trackRef.current;
    if (!el) return;
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, [update]);

  const step = (direction: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    const first = el.firstElementChild as HTMLElement | null;
    const gap = parseFloat(getComputedStyle(el).columnGap || "0") || 0;
    const amount = first ? first.offsetWidth + gap : el.clientWidth * 0.8;
    el.scrollBy({ left: direction * amount, behavior: reduce ? "auto" : "smooth" });
  };

  const ink = tone === "dark"
    ? { rail: "bg-white/20", fill: "bg-white", button: "border-white/40 hover:bg-white hover:text-black" }
    : { rail: "bg-black/20", fill: "bg-black", button: "border-black/40 text-black hover:bg-black hover:text-white" };

  return (
    <div className={className} role="region" aria-label={label} aria-roledescription="carousel">
      <div
        ref={trackRef}
        tabIndex={0}
        onScroll={update}
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") {
            event.preventDefault();
            step(1);
          } else if (event.key === "ArrowLeft") {
            event.preventDefault();
            step(-1);
          }
        }}
        // Mouse users can drag the row like a strip of film.
        onPointerDown={(event) => {
          if (event.pointerType !== "mouse" || !trackRef.current) return;
          drag.current = { x: event.clientX, left: trackRef.current.scrollLeft, moved: false };
        }}
        onPointerMove={(event) => {
          const el = trackRef.current;
          if (!drag.current || !el) return;
          const dx = event.clientX - drag.current.x;
          if (Math.abs(dx) > 6) {
            drag.current.moved = true;
            el.style.scrollSnapType = "none";
            el.scrollLeft = drag.current.left - dx;
          }
        }}
        onPointerUp={() => {
          const el = trackRef.current;
          if (el) el.style.scrollSnapType = "";
          setTimeout(() => (drag.current = null), 0);
        }}
        onPointerLeave={() => {
          const el = trackRef.current;
          if (el) el.style.scrollSnapType = "";
          drag.current = null;
        }}
        onClickCapture={(event) => {
          if (drag.current?.moved) {
            event.preventDefault();
            event.stopPropagation();
          }
        }}
        className={`flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain scroll-smooth [scrollbar-width:none] focus-visible:outline-offset-[-2px] md:gap-6 [&::-webkit-scrollbar]:hidden ${trackClassName}`}
      >
        {children}
      </div>

      {controls ? (
        <div className="gutter mt-6 flex items-center gap-6">
          <div className={`h-px flex-1 ${ink.rail}`}>
            <motion.div className={`h-px origin-left ${ink.fill}`} style={{ scaleX: smooth }} />
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => step(-1)}
              disabled={atStart}
              aria-label="Previous"
              className={`grid h-11 w-11 place-items-center border transition-colors duration-200 disabled:pointer-events-none disabled:opacity-30 ${ink.button}`}
            >
              <FiArrowLeft aria-hidden />
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              disabled={atEnd}
              aria-label="Next"
              className={`grid h-11 w-11 place-items-center border transition-colors duration-200 disabled:pointer-events-none disabled:opacity-30 ${ink.button}`}
            >
              <FiArrowRight aria-hidden />
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
