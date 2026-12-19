"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useReduceMotion } from "@/components/motion/useReduceMotion";
import { useState } from "react";
import { FiArrowUpRight } from "react-icons/fi";
import { pressMentions } from "@/app/data/siteContent";
import Reel from "@/components/Reel";

const CUT = [0.76, 0, 0.24, 1] as const;
const SETTLE = [0.22, 1, 0.36, 1] as const;

/**
 * Press coverage set like the quotes on a film poster. Large screens: pick an
 * outlet on the left, its headline plays on the right. Phones: a sideways reel.
 */
export default function Reviews() {
  const reduce = useReduceMotion();
  const [active, setActive] = useState(0);
  const current = pressMentions[active];

  return (
    <>
      {/* Large screens */}
      <div className="gutter hidden min-h-[70svh] grid-cols-12 gap-10 md:grid">
        <ul className="col-span-4 self-center border-t border-black/15" role="list">
          {pressMentions.map((item, i) => (
            <li key={item.outlet} className="border-b border-black/15">
              <button
                type="button"
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onClick={() => setActive(i)}
                aria-pressed={i === active}
                className="group flex w-full items-baseline justify-between gap-4 py-5 text-left"
              >
                <span
                  className={`text-[clamp(1.25rem,1.8vw,1.6rem)] font-semibold leading-tight transition-[color,transform] duration-300 ease-settle ${
                    i === active ? "translate-x-2 text-black" : "text-black/40 group-hover:text-black/70"
                  }`}
                >
                  {item.outlet}
                </span>
                <span
                  aria-hidden
                  className={`h-px bg-black transition-[width] duration-500 ease-cut ${i === active ? "w-12" : "w-0"}`}
                />
              </button>
            </li>
          ))}
        </ul>

        <div className="relative col-span-8 col-start-5 grid self-center">
          <AnimatePresence mode="wait" initial={false}>
            <motion.figure
              key={current.outlet}
              className="[grid-area:1/1]"
              initial={reduce ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0, transition: { duration: 0.5, ease: SETTLE } }}
              exit={{ opacity: 0, y: -12, transition: { duration: 0.2, ease: CUT } }}
            >
              <blockquote className="title text-[clamp(3rem,5.6vw,6.25rem)] text-black">
                &ldquo;{current.headline}&rdquo;
              </blockquote>
              <figcaption className="mt-8 grid max-w-[52rem] gap-6 md:grid-cols-[1fr_auto] md:items-end">
                <p className="max-w-[58ch] text-[1.0625rem] leading-relaxed text-black/70">{current.excerpt}</p>
                <a
                  href={current.href}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 whitespace-nowrap text-[0.9375rem] font-semibold text-black"
                >
                  <span className="line-link">Read on {current.outlet}</span>
                  <FiArrowUpRight aria-hidden />
                </a>
              </figcaption>
            </motion.figure>
          </AnimatePresence>
        </div>
      </div>

      {/* Phones */}
      <Reel
        label="Press coverage"
        tone="light"
        className="md:hidden"
        trackClassName="px-[var(--gutter)] scroll-px-[var(--gutter)]"
      >
        {pressMentions.map((item) => (
          <figure key={item.outlet} className="flex w-[84vw] shrink-0 snap-start flex-col border-t border-black pt-6">
            <figcaption className="text-lg font-semibold text-black/60">{item.outlet}</figcaption>
            <blockquote className="title mt-4 text-[2.75rem] text-black">&ldquo;{item.headline}&rdquo;</blockquote>
            <p className="mt-5 text-base leading-relaxed text-black/70">{item.excerpt}</p>
            <a
              href={item.href}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex items-center gap-2 text-[0.9375rem] font-semibold text-black"
            >
              <span className="line-link">Read on {item.outlet}</span>
              <FiArrowUpRight aria-hidden />
            </a>
          </figure>
        ))}
      </Reel>
    </>
  );
}
