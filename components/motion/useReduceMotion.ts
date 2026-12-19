"use client";

import { useEffect, useState } from "react";

/**
 * Whether the visitor asked for reduced motion.
 *
 * The server cannot know this, so the first render always says `false`, matching the
 * server's HTML. The real setting is read after mounting and kept up to date. Use this
 * instead of framer-motion's `useReducedMotion`, which reads the setting during the first
 * render in the browser and makes it differ from the server's HTML.
 */
export function useReduceMotion() {
  const [reduce, setReduce] = useState(false);
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduce(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  return reduce;
}
