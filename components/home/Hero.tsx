"use client";

import {
  motion,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform
} from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { homeContent } from "@/app/data/siteContent";

const CUT = [0.76, 0, 0.24, 1] as const;
const SETTLE = [0.22, 1, 0.36, 1] as const;
/** Each line is set to fill the same width, so the name reads as one locked block. Ratios are line width per em. */
const NAME_LINES = [
  { text: "Dr. Tochukwu", ratio: 5.42 },
  { text: "Macfoy", ratio: 3.05 }
] as const;

/** Waits for the opening titles to finish before the hero's entrance plays. */
export function useSiteReady() {
  const [ready, setReady] = useState(false);
  useEffect(() => {
    if (document.documentElement.dataset.ready === "true") {
      setReady(true);
      return;
    }
    const onReady = () => setReady(true);
    window.addEventListener("site:ready", onReady);
    return () => window.removeEventListener("site:ready", onReady);
  }, []);
  return ready;
}

/**
 * Scene one: one screen tall. The frame opens to a letterbox, the name rises,
 * and as the reader moves on the camera pushes in and the name spreads apart.
 * Nothing here adds scroll distance.
 */
export default function Hero() {
  const reduce = useReducedMotion();
  const ready = useSiteReady() || Boolean(reduce);
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });

  const photoScale = useTransform(scrollYProgress, [0, 1], [1, 1.2]);
  const photoY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const nameY = useTransform(scrollYProgress, [0, 1], ["0%", "-60%"]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.35], [1, 0]);

  // The portrait leans a little toward the pointer.
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const leanX = useSpring(mx, { stiffness: 60, damping: 20 });
  const leanY = useSpring(my, { stiffness: 60, damping: 20 });

  return (
    <section
      ref={sectionRef}
      aria-labelledby="hero-name"
      className="relative h-[100svh] min-h-[560px] overflow-hidden bg-black"
      onMouseMove={(event) => {
        if (reduce) return;
        mx.set((event.clientX / window.innerWidth - 0.5) * -24);
        my.set((event.clientY / window.innerHeight - 0.5) * -14);
      }}
    >
      {/* The still: full frame on phones; from tablets up it sits to the right so the name never covers his face. */}
      <motion.div className="absolute inset-[-3%] md:left-[34%]" style={reduce ? undefined : { scale: photoScale, y: photoY }}>
        <motion.div className="absolute inset-0" style={reduce ? undefined : { x: leanX, y: leanY }}>
          <motion.div
            className="absolute inset-0"
            initial={reduce ? false : { opacity: 0, scale: 1.14 }}
            animate={ready ? { opacity: 1, scale: 1 } : undefined}
            transition={{ duration: 2.6, ease: SETTLE }}
          >
            <Image
              src="/images/hero-section.jpg"
              alt="Dr. Foy in profile against a deep red light, wearing a patterned cap and agbada"
              fill
              priority
              quality={85}
              sizes="(min-width: 768px) 68vw, 100vw"
              className="graded object-cover object-[50%_6%]"
            />
          </motion.div>
        </motion.div>
      </motion.div>
      <div
        aria-hidden
        className="absolute inset-0 bg-[linear-gradient(to_top,rgba(0,0,0,0.94)_0%,rgba(0,0,0,0.4)_36%,rgba(0,0,0,0)_60%,rgba(0,0,0,0.4)_100%)]"
      />
      <div
        aria-hidden
        className="absolute inset-0 hidden bg-[linear-gradient(to_right,#000_34%,rgba(0,0,0,0.55)_46%,rgba(0,0,0,0)_64%)] md:block"
      />

      {/* The name */}
      <div className="gutter absolute inset-x-0 bottom-[calc(min(var(--bar),9svh)+1.25rem)]">
        <motion.div style={reduce ? undefined : { y: nameY }}>
          <h1 id="hero-name" className="sr-only">
            {homeContent.title}
          </h1>
          {/* The name as one justified block: both lines run the full width and rise letter by letter. */}
          <p aria-hidden className="title text-white [container-type:inline-size] md:w-[56%]">
            {NAME_LINES.map((line, row) => (
              <span
                key={line.text}
                className="block whitespace-nowrap tracking-[-0.005em]"
                style={{ fontSize: `calc(100cqw / ${line.ratio * 1.01})` }}
              >
                {line.text.split("").map((letter, i) => (
                  <span key={i} className="inline-block overflow-hidden align-bottom">
                    <motion.span
                      className="inline-block"
                      initial={reduce ? false : { y: "105%" }}
                      animate={ready ? { y: "0%" } : undefined}
                      transition={{ duration: 1.1, ease: CUT, delay: 0.3 + row * 0.15 + i * 0.03 }}
                    >
                      {letter === " " ? "\u00a0" : letter}
                    </motion.span>
                  </span>
                ))}
              </span>
            ))}
          </p>
        </motion.div>

        <motion.div
          className="mt-5 flex items-center justify-between gap-5"
          style={reduce ? undefined : { opacity: copyOpacity }}
        >
          <motion.p
            className="text-[1.0625rem] leading-snug text-white/85 md:text-xl"
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={ready ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.9, ease: SETTLE, delay: 0.85 }}
          >
            {homeContent.subtitle}
          </motion.p>
          {/* The header carries the booking button from small screens up. */}
          <motion.div
            className="sm:hidden"
            initial={reduce ? false : { opacity: 0, y: 14 }}
            animate={ready ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.9, ease: SETTLE, delay: 1 }}
          >
            <Link href={homeContent.cta.href} className="btn btn-light whitespace-nowrap">
              {homeContent.cta.label}
            </Link>
          </motion.div>
        </motion.div>
      </div>

      {/* Letterbox: thin widescreen bars at rest; on entry, the two black halves part to reveal it. */}
      <div aria-hidden className="absolute inset-x-0 top-0 z-10 h-[min(var(--bar),9svh)] bg-black" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 z-10 h-[min(var(--bar),9svh)] bg-black" />
      {reduce ? null : (
        <>
          <motion.div
            aria-hidden
            className="absolute inset-x-0 top-0 z-10 h-1/2 bg-black"
            initial={{ y: "0%" }}
            animate={ready ? { y: "-100%" } : undefined}
            transition={{ duration: 1.3, ease: CUT }}
          />
          <motion.div
            aria-hidden
            className="absolute inset-x-0 bottom-0 z-10 h-1/2 bg-black"
            initial={{ y: "0%" }}
            animate={ready ? { y: "100%" } : undefined}
            transition={{ duration: 1.3, ease: CUT }}
          />
        </>
      )}
    </section>
  );
}
