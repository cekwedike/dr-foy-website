"use client";

import { motion } from "framer-motion";
import { useReduceMotion } from "@/components/motion/useReduceMotion";
import type { ReactNode } from "react";

const CUT = [0.76, 0, 0.24, 1] as const;

/** Each page opens like a frame: two black halves part from the middle. */
export default function Template({ children }: { children: ReactNode }) {
  const reduce = useReduceMotion();

  return (
    <>
      {reduce ? null : (
        <div aria-hidden className="pointer-events-none fixed inset-0 z-[150]">
          <motion.div
            className="absolute inset-x-0 top-0 h-1/2 bg-black"
            initial={{ y: 0 }}
            animate={{ y: "-100%" }}
            transition={{ duration: 0.9, ease: CUT, delay: 0.15 }}
          />
          <motion.div
            className="absolute inset-x-0 bottom-0 h-1/2 bg-black"
            initial={{ y: 0 }}
            animate={{ y: "100%" }}
            transition={{ duration: 0.9, ease: CUT, delay: 0.15 }}
          />
          <motion.span
            className="absolute inset-x-0 top-1/2 h-px origin-center bg-white/70"
            initial={{ scaleX: 0, opacity: 1 }}
            animate={{ scaleX: 1, opacity: 0 }}
            transition={{ scaleX: { duration: 0.35, ease: CUT }, opacity: { duration: 0.2, delay: 0.3 } }}
          />
        </div>
      )}
      {children}
    </>
  );
}
