"use client";

import { motion } from "framer-motion";
import { useReduceMotion } from "@/components/motion/useReduceMotion";
import Image from "next/image";
import Link from "next/link";
import { ventures } from "@/app/data/siteContent";
import Reel from "@/components/Reel";
import { SplitWords } from "@/components/motion";

const SETTLE = [0.22, 1, 0.36, 1] as const;

/** The five ventures as posters on a sideways reel: one screen, no extra scroll. */
export default function NowShowing({
  heading = "Now showing",
  exclude
}: {
  heading?: string;
  exclude?: string;
}) {
  const reduce = useReduceMotion();
  const list = ventures.filter((venture) => venture.slug !== exclude);

  return (
    <section aria-labelledby="now-showing" className="bg-black py-20 md:py-24">
      <div className="gutter">
        <SplitWords as="h2" id="now-showing" text={heading} className="title text-[clamp(3.5rem,9vw,8rem)]" />
      </div>

      <Reel label="Ventures" className="mt-10" trackClassName="px-[var(--gutter)] scroll-px-[var(--gutter)]">
        {list.map((venture, i) => (
          <motion.div
            key={venture.slug}
            className="w-[78vw] shrink-0 snap-start sm:w-[46vw] lg:w-[31vw]"
            initial={reduce ? false : { opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8, ease: SETTLE, delay: i * 0.05 }}
          >
            <Link
              href={`/work/${venture.slug}`}
              data-cursor="View"
              draggable={false}
              className="group relative block h-[60svh] max-h-[44rem] min-h-[380px] overflow-hidden bg-neutral-900"
            >
              <Image
                src={venture.image}
                alt=""
                fill
                draggable={false}
                quality={80}
                sizes="(max-width: 639px) 78vw, (max-width: 1023px) 46vw, 31vw"
                className="graded object-cover transition-transform duration-[1.4s] ease-settle group-hover:scale-[1.06]"
                style={{ objectPosition: venture.position }}
              />
              <div
                aria-hidden
                className="absolute inset-0 bg-[linear-gradient(to_top,rgba(0,0,0,0.9)_0%,rgba(0,0,0,0.15)_50%,rgba(0,0,0,0)_70%)] transition-opacity duration-500 group-hover:opacity-80"
              />
              <span className="absolute inset-x-0 bottom-0 block p-6 md:p-8">
                {venture.logo ? (
                  // The venture's own logo. Sized by its shape so wide and tall marks carry the same weight.
                  <span
                    className="block max-w-[85%] transition-transform duration-500 ease-settle group-hover:-translate-y-2"
                    style={{
                      height: `calc(clamp(5.5rem, 8vw, 7.5rem) * ${(1 / Math.sqrt(venture.logo.width / venture.logo.height)).toFixed(3)})`,
                      aspectRatio: `${venture.logo.width} / ${venture.logo.height}`
                    }}
                  >
                    <Image
                      src={venture.logo.src}
                      alt={venture.title}
                      width={venture.logo.width}
                      height={venture.logo.height}
                      draggable={false}
                      sizes="320px"
                      loading="eager"
                      className="h-full w-auto object-contain object-left"
                    />
                  </span>
                ) : (
                  <span className="title block text-[clamp(2.75rem,4.6vw,4.75rem)] text-white transition-transform duration-500 ease-settle group-hover:-translate-y-2">
                    {venture.title}
                  </span>
                )}
                <span className="mt-3 block max-w-[34ch] text-[0.9375rem] leading-snug text-white/80">
                  {venture.subtitle}
                </span>
              </span>
            </Link>
          </motion.div>
        ))}
      </Reel>
    </section>
  );
}
