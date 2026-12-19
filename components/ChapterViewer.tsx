"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useReduceMotion } from "@/components/motion/useReduceMotion";
import Image from "next/image";
import { useId, useRef, useState, type ReactNode } from "react";
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";

const CUT = [0.76, 0, 0.24, 1] as const;
const SETTLE = [0.22, 1, 0.36, 1] as const;

export type Chapter = {
  key: string;
  /** Short name on the chapter switch. */
  tab: string;
  image: string;
  imagePosition?: string;
  alt: string;
  content: ReactNode;
};

/**
 * A fixed frame whose picture and text change in place: many chapters,
 * one screen of scroll. Tabs, arrow keys, buttons or a swipe change chapter.
 */
export default function ChapterViewer({
  chapters,
  label,
  imageSide = "left",
  heading,
  className = ""
}: {
  chapters: Chapter[];
  label: string;
  imageSide?: "left" | "right";
  /** Optional heading above the chapter switch. */
  heading?: ReactNode;
  className?: string;
}) {
  const reduce = useReduceMotion();
  const id = useId();
  const [active, setActive] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const swipe = useRef<number | null>(null);

  const go = (index: number, focus = false) => {
    const next = (index + chapters.length) % chapters.length;
    if (next === active) return;
    setDirection(next > active ? 1 : -1);
    setActive(next);
    if (focus) tabRefs.current[next]?.focus();
  };

  const current = chapters[active];

  return (
    <div className={`grid md:min-h-[100svh] md:grid-cols-2 ${className}`}>
      {/* The frame */}
      <div
        className={`relative h-[52svh] min-h-[320px] overflow-hidden bg-black md:sticky md:top-0 md:h-[100svh] ${
          imageSide === "right" ? "md:order-2" : ""
        }`}
      >
        <AnimatePresence initial={false} custom={direction}>
          <motion.div
            key={current.key}
            className="absolute inset-0"
            custom={direction}
            initial={reduce ? false : { clipPath: "inset(50% 0% 50% 0%)", scale: 1.08 }}
            animate={{ clipPath: "inset(0% 0% 0% 0%)", scale: 1, transition: { duration: 0.9, ease: CUT } }}
            exit={{ opacity: 1, transition: { duration: 0.9 } }}
          >
            <Image
              src={current.image}
              alt={current.alt}
              fill
              quality={82}
              sizes="(max-width: 767px) 100vw, 50vw"
              className="graded object-cover"
              style={{ objectPosition: current.imagePosition ?? "50% 25%" }}
            />
          </motion.div>
        </AnimatePresence>
        <div aria-hidden className="absolute inset-0 bg-[linear-gradient(to_top,rgba(0,0,0,0.55),rgba(0,0,0,0)_45%)]" />
        <p aria-hidden className="title absolute bottom-4 left-[var(--gutter)] text-[clamp(4rem,9vw,8rem)] text-white/90">
          {String(active + 1).padStart(2, "0")}
          <span className="text-white/40">/{String(chapters.length).padStart(2, "0")}</span>
        </p>
      </div>

      {/* The words */}
      <div className="gutter flex flex-col justify-center py-12 md:py-28 lg:px-[clamp(3rem,6vw,6rem)]">
        {heading ? <div className="mb-8 md:mb-10">{heading}</div> : null}
        <div
          role="tablist"
          aria-label={label}
          className="-mx-1 flex gap-1 overflow-x-auto pb-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          onKeyDown={(event) => {
            if (event.key === "ArrowRight") go(active + 1, true);
            if (event.key === "ArrowLeft") go(active - 1, true);
          }}
        >
          {chapters.map((chapter, i) => (
            <button
              key={chapter.key}
              ref={(el) => {
                tabRefs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`${id}-tab-${i}`}
              aria-selected={i === active}
              aria-controls={`${id}-panel`}
              tabIndex={i === active ? 0 : -1}
              onClick={() => go(i)}
              className={`relative shrink-0 px-3 py-2 text-left text-[0.875rem] font-medium transition-colors duration-200 ${
                i === active ? "text-white" : "text-white/45 hover:text-white/80"
              }`}
            >
              {chapter.tab}
              {i === active ? (
                <motion.span
                  layoutId={`${id}-underline`}
                  className="absolute inset-x-3 bottom-0 h-px bg-white"
                  transition={{ duration: reduce ? 0 : 0.35, ease: SETTLE }}
                />
              ) : null}
            </button>
          ))}
        </div>

        <div
          id={`${id}-panel`}
          role="tabpanel"
          aria-labelledby={`${id}-tab-${active}`}
          className="mt-10 grid md:mt-14"
          onPointerDown={(event) => (swipe.current = event.clientX)}
          onPointerUp={(event) => {
            if (swipe.current === null || event.pointerType === "mouse") return;
            const dx = event.clientX - swipe.current;
            if (Math.abs(dx) > 50) go(active + (dx < 0 ? 1 : -1));
            swipe.current = null;
          }}
        >
          {/* Every chapter sits in the same cell, so the height never jumps. */}
          {chapters.map((chapter, i) => (
            <motion.div
              key={chapter.key}
              className={`[grid-area:1/1] ${i === active ? "" : "pointer-events-none invisible"}`}
              initial={false}
              animate={
                i === active
                  ? { opacity: 1, x: 0, transition: { duration: reduce ? 0 : 0.6, ease: SETTLE, delay: reduce ? 0 : 0.15 } }
                  : { opacity: 0, x: reduce ? 0 : (i < active ? -24 : 24), transition: { duration: reduce ? 0 : 0.25, ease: CUT } }
              }
            >
              {chapter.content}
            </motion.div>
          ))}
        </div>

        <div className="mt-12 flex gap-2">
          <button
            type="button"
            onClick={() => go(active - 1)}
            aria-label="Previous chapter"
            className="grid h-11 w-11 place-items-center border border-white/40 transition-colors duration-200 hover:bg-white hover:text-black"
          >
            <FiArrowLeft aria-hidden />
          </button>
          <button
            type="button"
            onClick={() => go(active + 1)}
            className="inline-flex h-11 items-center gap-3 border border-white/40 px-5 text-[0.875rem] font-medium transition-colors duration-200 hover:bg-white hover:text-black"
          >
            {active === chapters.length - 1 ? `Back to ${chapters[0].tab}` : `Next: ${chapters[active + 1].tab}`}
            <FiArrowRight aria-hidden />
          </button>
        </div>
      </div>
    </div>
  );
}
