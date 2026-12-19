"use client";

import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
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

type Photo = { id: string; src: string; alt: string; pos: string };
type Rect = { l: number; t: number; w: number; h: number };

/** His photos, in landing order. The last one lands on top and becomes the sliced portrait. */
const DECK: Photo[] = [
  { id: "great", src: "/images/foy-the-great.png", alt: "", pos: "50% 20%" },
  { id: "portrait", src: "/images/foy.jpg", alt: "", pos: "50% 20%" },
  { id: "smoke", src: "/images/foy-3.jpg", alt: "", pos: "50% 25%" },
  { id: "studio", src: "/images/dr-foy.jpg", alt: "", pos: "50% 20%" },
  { id: "dance", src: "/images/energize-foy.jpg", alt: "", pos: "50% 20%" },
  { id: "suit", src: "/images/foy-1.jpg", alt: "", pos: "50% 20%" },
  { id: "energetic", src: "/images/foy-the-energetic.jpg", alt: "", pos: "50% 20%" },
  {
    id: "hero",
    src: "/images/hero-section.jpg",
    alt: "Dr. Foy in profile against a deep red light, wearing a patterned cap and agbada",
    pos: "50% 8%"
  }
];

const HERO_INDEX = DECK.length - 1;
const JITTER = [-8, 6, -4, 9, -6, 4, -2, 0];
const LAND_GAP = 0.17;
const FLY = 0.85;
const DEAL_AT = DECK.length * LAND_GAP + FLY + 0.45;
const DRIFT = [0, 3, -2.5, 4, 1];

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

function useIsWide() {
  const [wide, setWide] = useState(true);
  useEffect(() => {
    const query = window.matchMedia("(min-width: 768px)");
    const update = () => setWide(query.matches);
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  return wide;
}

const pileRect = (wide: boolean): Rect => (wide ? { l: 52, t: 20, w: 24, h: 60 } : { l: 21, t: 14, w: 58, h: 44 });
const sliceRect = (wide: boolean): Rect => (wide ? { l: 40, t: 11, w: 57, h: 78 } : { l: 4, t: 11, w: 92, h: 50 });

function PhotoFill({ photo }: { photo: Photo }) {
  const isHero = photo.id === "hero";
  return (
    <Image
      src={photo.src}
      alt={photo.alt}
      fill
      priority={isHero}
      loading={isHero ? undefined : "eager"}
      quality={isHero ? 85 : 70}
      sizes={isHero ? "(min-width: 768px) 60vw, 100vw" : "(min-width: 768px) 25vw, 60vw"}
      className="graded object-cover"
      style={{ objectPosition: photo.pos }}
    />
  );
}

/** The portrait, cut into vertical strips that open with black gaps between them. */
function Sliced({ photo, open, wide, instant }: { photo: Photo; open: boolean; wide: boolean; instant: boolean }) {
  const count = wide ? 5 : 4;
  return (
    <motion.div
      className="absolute inset-0 flex"
      initial={false}
      transition={{ duration: instant ? 0 : 1.1, ease: CUT }}
      animate={{ columnGap: open ? (wide ? "14px" : "8px") : "0px" }}
    >
      {Array.from({ length: count }, (_, i) => (
        <motion.div
          key={i}
          className="relative h-full flex-1 overflow-hidden"
          initial={false}
          animate={{ y: open ? `${DRIFT[i]}%` : "0%" }}
          transition={{ duration: instant ? 0 : 1.1, ease: CUT, delay: open && !instant ? i * 0.05 : 0 }}
        >
          <div className="absolute inset-y-0" style={{ left: `${-i * 100}%`, width: `${count * 100}%` }}>
            <PhotoFill photo={photo} />
          </div>
        </motion.div>
      ))}
    </motion.div>
  );
}

/**
 * Scene one: one screen tall. His photos fly in and stack on top of each other;
 * the last, his portrait in red, is cut into strips that open with black gaps,
 * and the name rises beside it. Nothing here adds scroll distance.
 */
export default function Hero() {
  // Read after mounting, so the server and the first browser render always match.
  const prefersReduced = useReducedMotion();
  const [reduce, setReduce] = useState(false);
  useEffect(() => setReduce(Boolean(prefersReduced)), [prefersReduced]);
  const ready = useSiteReady() || reduce;
  const wide = useIsWide();
  const [phase, setPhase] = useState<"wait" | "stack" | "deal">("wait");

  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const photosY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const nameY = useTransform(scrollYProgress, [0, 1], ["0%", "-60%"]);
  const copyOpacity = useTransform(scrollYProgress, [0, 0.35], [1, 0]);

  useEffect(() => {
    if (reduce) {
      setPhase("deal");
      return;
    }
    if (!ready) return;
    setPhase("stack");
    const timer = window.setTimeout(() => setPhase("deal"), DEAL_AT * 1000);
    return () => window.clearTimeout(timer);
  }, [ready, reduce]);

  const dealt = phase === "deal";
  const pile = pileRect(wide);
  const nameDelay = reduce ? 0 : 0.45;

  return (
    <section
      ref={sectionRef}
      aria-labelledby="hero-name"
      className="relative isolate h-[100svh] min-h-[600px] overflow-hidden bg-black"
    >
      <h1 id="hero-name" className="sr-only">
        {homeContent.title}
      </h1>

      <motion.div className="absolute inset-0" style={reduce ? undefined : { y: photosY }}>
        {DECK.map((photo, i) => {
          const isHero = i === HERO_INDEX;
          // In reduced motion only the portrait is drawn, already open.
          if (reduce && !isHero) return null;
          const side = i % 2 === 0 ? -1 : 1;
          const leaving = dealt && !isHero;
          const rect = dealt && isHero ? sliceRect(wide) : pile;

          return (
            <motion.div
              key={photo.id}
              aria-hidden={isHero ? undefined : true}
              className="absolute overflow-hidden shadow-[0_30px_60px_rgba(0,0,0,0.55)]"
              style={{ zIndex: i + 1 }}
              initial={{
                      left: `${pile.l}%`,
                      top: `${pile.t}%`,
                      width: `${pile.w}%`,
                      height: `${pile.h}%`,
                      x: `${side * 120}vw`,
                      y: `${((i % 3) - 1) * 45}vh`,
                      rotate: side * (28 + i * 5),
                      opacity: 1
                    }}
              animate={
                phase === "wait"
                  ? undefined
                  : {
                      left: `${rect.l}%`,
                      top: `${rect.t}%`,
                      width: `${rect.w}%`,
                      height: `${rect.h}%`,
                      x: "0vw",
                      y: leaving ? "40vh" : "0vh",
                      rotate: dealt ? 0 : JITTER[i],
                      opacity: leaving ? 0 : 1
                    }
              }
              transition={
                reduce
                  ? { duration: 0 }
                  : phase === "stack"
                  ? { duration: FLY, ease: SETTLE, delay: i * LAND_GAP }
                  : { duration: leaving ? 0.6 : 1.1, ease: CUT, delay: leaving ? 0 : 0.08 }
              }
            >
              {isHero ? <Sliced photo={photo} open={dealt} wide={wide} instant={reduce} /> : <PhotoFill photo={photo} />}
            </motion.div>
          );
        })}
      </motion.div>

      {/* The name */}
      <div className="gutter absolute inset-x-0 bottom-[6svh] z-30">
        <motion.div style={reduce ? undefined : { y: nameY }}>
          {/* The name as one justified block: both lines run the full width and rise letter by letter. */}
          <p aria-hidden className="title text-white [container-type:inline-size] md:w-[35%]">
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
                      initial={{ y: "105%" }}
                      animate={dealt ? { y: "0%" } : undefined}
                      transition={reduce ? { duration: 0 } : { duration: 1.05, ease: CUT, delay: nameDelay + row * 0.15 + i * 0.03 }}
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
          className="mt-5 flex items-center justify-between gap-5 md:w-[35%]"
          style={reduce ? undefined : { opacity: copyOpacity }}
        >
          <motion.p
            className="text-[1.0625rem] leading-snug text-white/85 md:text-xl"
            initial={{ opacity: 0, y: 14 }}
            animate={dealt ? { opacity: 1, y: 0 } : undefined}
            transition={reduce ? { duration: 0 } : { duration: 0.9, ease: SETTLE, delay: nameDelay + 0.6 }}
          >
            {homeContent.subtitle}
          </motion.p>
          {/* The header carries the booking button from small screens up. */}
          <motion.div
            className="sm:hidden"
            initial={{ opacity: 0, y: 14 }}
            animate={dealt ? { opacity: 1, y: 0 } : undefined}
            transition={reduce ? { duration: 0 } : { duration: 0.9, ease: SETTLE, delay: nameDelay + 0.75 }}
          >
            <Link href={homeContent.cta.href} className="btn btn-light whitespace-nowrap">
              {homeContent.cta.label}
            </Link>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
