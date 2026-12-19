"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useReduceMotion } from "@/components/motion/useReduceMotion";
import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { homeMovementClosing } from "@/app/data/siteContent";

const CUT = [0.76, 0, 0.24, 1] as const;
const SETTLE = [0.22, 1, 0.36, 1] as const;

/** The last scene before the credits: one screen, the two lines meet from either side. */
export default function Finale() {
  const reduce = useReduceMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const photoY = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);
  const [first, second] = homeMovementClosing.title;

  return (
    <section ref={ref} aria-labelledby="finale-heading" className="relative flex min-h-[100svh] items-end overflow-hidden bg-black">
      <motion.div className="absolute inset-x-0 -inset-y-[10%]" style={reduce ? undefined : { y: photoY }}>
        <Image
          src="/images/foy-the-great.png"
          alt="Dr. Foy seated in a dark suit, chin resting on his hand, smoke behind him"
          fill
          quality={82}
          sizes="100vw"
          className="graded object-cover object-[60%_25%]"
        />
      </motion.div>
      <div aria-hidden className="absolute inset-0 bg-[linear-gradient(to_top,#000_0%,rgba(0,0,0,0.55)_45%,rgba(0,0,0,0.15)_100%)]" />

      <div className="gutter relative w-full pb-16 pt-40 md:pb-20">
        <h2 id="finale-heading" className="overflow-hidden">
          <motion.span
            className="title block text-[clamp(4.5rem,14vw,15rem)]"
            initial={reduce ? false : { x: "-30%", opacity: 0 }}
            whileInView={{ x: "0%", opacity: 1 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 1.2, ease: CUT }}
          >
            {first}
          </motion.span>
          <motion.span
            className="title block text-right text-[clamp(4.5rem,14vw,15rem)]"
            initial={reduce ? false : { x: "30%", opacity: 0 }}
            whileInView={{ x: "0%", opacity: 1 }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 1.2, ease: CUT, delay: 0.1 }}
          >
            {second}
          </motion.span>
        </h2>
        <motion.div
          className="mt-10"
          initial={reduce ? false : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.9, ease: SETTLE, delay: 0.35 }}
        >
          <Link href="/book" className="btn btn-light">
            Book Dr. Foy
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
