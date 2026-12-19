"use client";

import {
  animate,
  motion,
  useInView,
  useMotionValue,
  useScroll,
  useTransform,
  type MotionValue
} from "framer-motion";
import { useReduceMotion } from "@/components/motion/useReduceMotion";
import Image from "next/image";
import { useEffect, useRef, type ElementType, type ReactNode } from "react";

export const EASE = [0.22, 1, 0.36, 1] as const;
export const EASE_IN_OUT = [0.76, 0, 0.24, 1] as const;

/* ------------------------------------------------------------------ */
/* Reveal: rises and fades in once when it enters the viewport         */
/* ------------------------------------------------------------------ */

export function Reveal({
  children,
  className,
  delay = 0,
  y = 48,
  amount = 0.25
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  amount?: number;
}) {
  const reduce = useReduceMotion();
  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount }}
      transition={{ duration: 1, ease: EASE, delay }}
    >
      {children}
    </motion.div>
  );
}

/* ------------------------------------------------------------------ */
/* SplitWords: each word rises out of its own mask, staggered          */
/* ------------------------------------------------------------------ */

export function SplitWords({
  text,
  as: Tag = "span",
  className,
  delay = 0,
  stagger = 0.07,
  onView = true,
  id
}: {
  text: string;
  as?: ElementType;
  className?: string;
  delay?: number;
  stagger?: number;
  /** false: animate on mount instead of when scrolled into view */
  onView?: boolean;
  id?: string;
}) {
  const reduce = useReduceMotion();
  const words = text.split(" ");
  const trigger = onView
    ? { whileInView: "show", viewport: { once: true, amount: 0.5 } }
    : { animate: "show" };

  return (
    <Tag className={className} id={id}>
      <span className="sr-only">{text}</span>
      <motion.span
        aria-hidden
        className="block"
        initial={reduce ? false : "hidden"}
        {...trigger}
        variants={{ show: { transition: { staggerChildren: stagger, delayChildren: delay } } }}
      >
        {words.map((word, i) => (
          <span key={`${word}-${i}`}>
            <span className="-mb-[0.14em] inline-block overflow-hidden pb-[0.14em] align-top">
              <motion.span
                className="inline-block will-change-transform"
                variants={{
                  hidden: { y: "112%", rotate: 4 },
                  show: { y: "0%", rotate: 0, transition: { duration: 1.05, ease: EASE } }
                }}
              >
                {word}
              </motion.span>
            </span>
            {i < words.length - 1 ? " " : null}
          </span>
        ))}
      </motion.span>
    </Tag>
  );
}

/* ------------------------------------------------------------------ */
/* ScrollWords: words light up one by one as the reader scrolls        */
/* ------------------------------------------------------------------ */

function LitWord({ progress, range, children }: { progress: MotionValue<number>; range: [number, number]; children: string }) {
  const opacity = useTransform(progress, range, [0.12, 1]);
  const y = useTransform(progress, range, [12, 0]);
  return (
    <>
      <motion.span aria-hidden className="inline-block" style={{ opacity, y }}>
        {children}
      </motion.span>{" "}
    </>
  );
}

export function ScrollWords({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const reduce = useReduceMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.4"] });
  const words = text.split(" ");

  if (reduce) return <p className={className}>{text}</p>;

  return (
    <p ref={ref} className={className}>
      <span className="sr-only">{text}</span>
      {words.map((word, i) => (
        <LitWord key={`${word}-${i}`} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]}>
          {word}
        </LitWord>
      ))}
    </p>
  );
}

/* ------------------------------------------------------------------ */
/* MaskImage: opens like a letterbox from its centre line, then drifts */
/* ------------------------------------------------------------------ */

export function MaskImage({
  src,
  alt,
  sizes,
  className = "",
  position = "50% 30%",
  priority,
  drift = 70,
  from = "center"
}: {
  src: string;
  alt: string;
  sizes: string;
  className?: string;
  position?: string;
  priority?: boolean;
  drift?: number;
  from?: "center" | "bottom" | "left" | "right";
}) {
  // The observed wrapper is never clipped: a fully clipped element never counts as "in view".
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReduceMotion();
  const inView = useInView(ref, { once: true, amount: 0.15 });
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [-drift, drift]);
  const hidden =
    from === "left"
      ? "inset(0% 100% 0% 0%)"
      : from === "right"
        ? "inset(0% 0% 0% 100%)"
        : from === "bottom"
          ? "inset(100% 0% 0% 0%)"
          : "inset(50% 0% 50% 0%)";
  const shown = reduce || inView;

  return (
    <div ref={ref} className={`relative ${className}`}>
      <motion.div
        className="absolute inset-0 overflow-hidden bg-black"
        initial={reduce ? false : { clipPath: hidden }}
        animate={{ clipPath: shown ? "inset(0% 0% 0% 0%)" : hidden }}
        transition={{ duration: 1.4, ease: EASE_IN_OUT }}
      >
        <motion.div className="absolute inset-x-0" style={{ top: -drift, bottom: -drift, y: reduce ? 0 : y }}>
          <motion.div
            className="absolute inset-0"
            initial={reduce ? false : { scale: 1.3 }}
            animate={{ scale: shown ? 1 : 1.3 }}
            transition={{ duration: 1.8, ease: EASE }}
          >
            <Image
              src={src}
              alt={alt}
              fill
              priority={priority}
              quality={82}
              sizes={sizes}
              className="graded object-cover"
              style={{ objectPosition: position }}
            />
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Counter: counts up once when it comes into view                     */
/* ------------------------------------------------------------------ */

export function Counter({ to, suffix = "", className }: { to: number; suffix?: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const reduce = useReduceMotion();
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const value = useMotionValue(0);
  const text = useTransform(value, (v) => `${Math.round(v).toLocaleString("en-US")}${suffix}`);

  useEffect(() => {
    if (reduce) {
      value.set(to);
      return;
    }
    if (!inView) return;
    const controls = animate(value, to, { duration: 2.2, ease: EASE });
    return () => controls.stop();
  }, [inView, reduce, to, value]);

  return (
    <motion.span ref={ref} className={className}>
      {text}
    </motion.span>
  );
}

/* ------------------------------------------------------------------ */
/* GrowBar: a bar that grows to its width when it comes into view      */
/* ------------------------------------------------------------------ */

export function GrowBar({ width, delay = 0, className = "" }: { width: string; delay?: number; className?: string }) {
  const reduce = useReduceMotion();
  return (
    <span className={`block ${className}`} style={{ width }} aria-hidden>
      <motion.span
        className="block h-full w-full origin-left bg-current"
        initial={reduce ? false : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.8 }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay }}
      />
    </span>
  );
}
