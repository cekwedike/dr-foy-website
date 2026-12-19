"use client";

import { MotionConfig } from "framer-motion";
import type { ReactNode } from "react";

/**
 * For visitors who ask for reduced motion, framer-motion skips movement and scaling,
 * including entrances that begin before the page knows that setting.
 */
export default function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
