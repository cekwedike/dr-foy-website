"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useReduceMotion } from "@/components/motion/useReduceMotion";
import Image from "next/image";
import { useRef, type ReactNode } from "react";

const CUT = [0.76, 0, 0.24, 1] as const;
const SETTLE = [0.22, 1, 0.36, 1] as const;

/**
 * An inner page's opening shot: a letterboxed still, a poster title and the
 * serif voice line. Shorter than a screen, so the page gets going quickly.
 */
export default function PageHero({
  image,
  alt,
  position = "50% 25%",
  title,
  voice,
  children
}: {
  image: string;
  alt: string;
  position?: string;
  title: string;
  voice?: string;
  children?: ReactNode;
}) {
  const reduce = useReduceMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const photoY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);
  const photoScale = useTransform(scrollYProgress, [0, 1], [1, 1.15]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "-35%"]);
  const words = title.split(" ");

  return (
    <section ref={ref} className="relative flex h-[88svh] min-h-[520px] items-end overflow-hidden bg-black">
      <motion.div className="absolute inset-0" style={reduce ? undefined : { y: photoY, scale: photoScale }}>
        <motion.div
          className="absolute inset-0"
          initial={reduce ? false : { scale: 1.12, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 2.2, ease: SETTLE, delay: 0.2 }}
        >
          <Image src={image} alt={alt} fill priority quality={85} sizes="100vw" className="graded object-cover" style={{ objectPosition: position }} />
        </motion.div>
      </motion.div>
      <div aria-hidden className="absolute inset-0 bg-[linear-gradient(to_top,rgba(0,0,0,0.92)_0%,rgba(0,0,0,0.35)_45%,rgba(0,0,0,0.2)_100%)]" />

      <motion.div className="gutter relative w-full pb-[calc(min(var(--bar),7svh)+2rem)]" style={reduce ? undefined : { y: textY }}>
        <h1 className="title text-[clamp(4rem,11vw,11rem)]">
          <span className="sr-only">{title}</span>
          <span aria-hidden>
            {words.map((word, i) => (
              <span key={`${word}-${i}`} className="inline-block overflow-hidden align-bottom">
                <motion.span
                  className="inline-block"
                  initial={reduce ? false : { y: "105%" }}
                  animate={{ y: "0%" }}
                  transition={{ duration: 1, ease: CUT, delay: 0.55 + i * 0.06 }}
                >
                  {word}
                </motion.span>
                {i < words.length - 1 ? "\u00a0" : null}
              </span>
            ))}
          </span>
        </h1>
        {voice ? (
          <motion.p
            className="mt-5 max-w-[40ch] text-[clamp(1.15rem,1.7vw,1.5rem)] leading-snug text-white/85"
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: SETTLE, delay: 0.95 }}
          >
            {voice}
          </motion.p>
        ) : null}
        {children ? (
          <motion.div
            initial={reduce ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: SETTLE, delay: 1.1 }}
          >
            {children}
          </motion.div>
        ) : null}
      </motion.div>

      <div aria-hidden className="absolute inset-x-0 top-0 h-[min(var(--bar),7svh)] bg-black" />
      <div aria-hidden className="absolute inset-x-0 bottom-0 h-[min(var(--bar),7svh)] bg-black" />
    </section>
  );
}
