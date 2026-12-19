"use client";

import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useReduceMotion } from "@/components/motion/useReduceMotion";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { FiInstagram, FiLinkedin, FiYoutube } from "react-icons/fi";
import { socialLinks, ventures } from "@/app/data/siteContent";
import BrandWordmark from "@/components/BrandWordmark";

const ENTER = [0.22, 1, 0.36, 1] as const;
const EXIT = [0.4, 0, 1, 1] as const;
const icons = { Instagram: FiInstagram, LinkedIn: FiLinkedin, YouTube: FiYoutube } as const;

const pages = [
  { href: "/", label: "Home", image: "/images/hero-section.jpg", position: "50% 8%" },
  { href: "/about", label: "About", image: "/images/foy-the-great.png", position: "60% 25%" },
  { href: "/press", label: "Press", image: "/images/foy-3.jpg", position: "50% 25%" },
  { href: "/book", label: "Book Dr. Foy", image: "/images/dr-foy.jpg", position: "50% 22%" }
] as const;

type Frame = { image: string; position: string };

/** Tells smooth scrolling to pause while the menu covers the page. */
function announce(open: boolean) {
  window.dispatchEvent(new CustomEvent("menu:toggle", { detail: open }));
}

export default function Navbar() {
  const pathname = usePathname();
  const reduce = useReduceMotion();
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [frame, setFrame] = useState<Frame>(pages[0]);
  const { scrollY } = useScroll();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  // Slide away while reading down the page; return on the way back up.
  useMotionValueEvent(scrollY, "change", (current) => {
    const previous = scrollY.getPrevious() ?? 0;
    setHidden(current > previous && current > 160);
  });

  // Close on navigation.
  useEffect(() => setOpen(false), [pathname]);

  // While open: lock the page, focus the first link, close on Escape.
  useEffect(() => {
    announce(open);
    if (!open) return;
    const html = document.documentElement;
    const previous = html.style.overflow;
    html.style.overflow = "hidden";
    const current = pages.find((p) => p.href === pathname) ?? ventures.find((v) => `/work/${v.slug}` === pathname);
    if (current) setFrame({ image: current.image, position: current.position });
    const focusTimer = setTimeout(() => firstLinkRef.current?.focus(), 60);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      html.style.overflow = previous;
      clearTimeout(focusTimer);
      window.removeEventListener("keydown", onKey);
    };
  }, [open, pathname]);

  const item = (i: number) => ({
    initial: reduce ? false : { opacity: 0, y: 24 },
    animate: { opacity: 1, y: 0, transition: { duration: 0.32, ease: ENTER, delay: 0.06 + i * 0.05 } },
    exit: { opacity: 0, transition: { duration: 0.12 } }
  });

  return (
    <>
      {/* The bar inverts whatever sits behind it, so it reads over any frame. */}
      <motion.header
        className="gutter fixed inset-x-0 top-0 z-[60] flex h-20 items-center justify-between gap-6 text-white mix-blend-difference"
        animate={{ y: hidden && !open ? "-110%" : "0%" }}
        transition={{ duration: hidden ? 0.3 : 0.45, ease: ENTER }}
      >
        <Link href="/" aria-label="Dr Tochukwu MacFoy, home" className="min-w-0 shrink">
          <BrandWordmark className="block text-[clamp(1.35rem,2.4vw,1.9rem)]" />
        </Link>

        <div className="flex items-center gap-3 sm:gap-5">
          <Link
            href="/book"
            className={`btn btn-ghost hidden min-h-[2.75rem] px-6 text-[0.875rem] transition-opacity duration-200 sm:inline-flex ${
              open ? "pointer-events-none opacity-0" : ""
            }`}
            tabIndex={open ? -1 : undefined}
          >
            Book Dr. Foy
          </Link>
          <button
            ref={toggleRef}
            type="button"
            aria-expanded={open}
            aria-controls="site-menu"
            onClick={() => setOpen((value) => !value)}
            className="group flex h-11 items-center gap-3 pl-2 text-[0.9375rem] font-semibold"
          >
            <span className="relative block h-3 w-7" aria-hidden>
              <span
                className={`absolute left-0 top-0 block h-[2px] w-full bg-current transition-transform duration-300 ease-settle ${
                  open ? "translate-y-[5px] rotate-45" : "group-hover:-translate-y-px"
                }`}
              />
              <span
                className={`absolute bottom-0 left-0 block h-[2px] bg-current transition-[transform,width] duration-300 ease-settle ${
                  open ? "w-full -translate-y-[5px] -rotate-45" : "w-4 group-hover:w-full"
                }`}
              />
            </span>
            <span className="w-11 text-left">{open ? "Close" : "Menu"}</span>
          </button>
        </div>
      </motion.header>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="site-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            data-lenis-prevent
            className="fixed inset-0 z-50 overflow-y-auto bg-black"
            initial={reduce ? false : { clipPath: "inset(50% 0% 50% 0%)" }}
            animate={{ clipPath: "inset(0% 0% 0% 0%)", transition: { duration: 0.25, ease: ENTER } }}
            exit={{ clipPath: "inset(50% 0% 50% 0%)", transition: { duration: 0.17, ease: EXIT } }}
          >
            <div className="grid min-h-full md:grid-cols-12">
              {/* The index */}
              <nav
                aria-label="Main"
                className="gutter flex flex-col justify-between gap-12 pb-8 pt-28 md:col-span-7 md:pb-10 md:pt-32"
                onMouseLeave={() => {
                  const current = pages.find((p) => p.href === pathname);
                  if (current) setFrame(current);
                }}
              >
                <ul className="group/list">
                  {pages.map((page, i) => (
                    <motion.li key={page.href} {...item(i)}>
                      <Link
                        ref={i === 0 ? firstLinkRef : undefined}
                        href={page.href}
                        aria-current={pathname === page.href ? "page" : undefined}
                        onMouseEnter={() => setFrame(page)}
                        onFocus={() => setFrame(page)}
                        className="title inline-block py-0.5 text-[clamp(3.25rem,9vw,7.5rem)] transition-opacity duration-200 group-hover/list:opacity-30 hover:!opacity-100 focus-visible:!opacity-100"
                      >
                        {page.label}
                      </Link>
                    </motion.li>
                  ))}
                </ul>

                <motion.div {...item(pages.length)}>
                  <p className="text-[0.9375rem] font-semibold text-white/50">Ventures</p>
                  <ul className="mt-3 max-w-[40rem]">
                    {ventures.map((venture) => (
                      <li key={venture.slug}>
                        <Link
                          href={`/work/${venture.slug}`}
                          aria-current={pathname === `/work/${venture.slug}` ? "page" : undefined}
                          onMouseEnter={() => setFrame(venture)}
                          onFocus={() => setFrame(venture)}
                          className="group flex items-baseline justify-between gap-4 border-b border-white/15 py-3 transition-colors duration-200 hover:border-white"
                        >
                          <span className="whitespace-nowrap text-lg font-semibold">{venture.title}</span>
                          <span className="hidden truncate text-sm text-white/50 transition-colors duration-200 group-hover:text-white/80 sm:block">
                            {venture.subtitle}
                          </span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </motion.div>

                <motion.div {...item(pages.length + 1)} className="flex flex-wrap items-center justify-between gap-6">
                  <ul className="flex flex-wrap gap-x-7 gap-y-3">
                    {socialLinks.map((social) => {
                      const Icon = icons[social.label];
                      return (
                        <li key={social.label}>
                          <a
                            href={social.href}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-2.5 text-[0.9375rem] text-white/70 transition-colors hover:text-white"
                          >
                            <Icon aria-hidden className="h-4 w-4" />
                            {social.label}
                          </a>
                        </li>
                      );
                    })}
                  </ul>
                  <Link href="/book" className="btn btn-light sm:hidden">
                    Book Dr. Foy
                  </Link>
                </motion.div>
              </nav>

              {/* The frame: shows where each link leads */}
              <div className="relative hidden overflow-hidden md:col-span-5 md:block">
                <AnimatePresence initial={false}>
                  <motion.div
                    key={frame.image}
                    className="absolute inset-0"
                    initial={reduce ? false : { clipPath: "inset(50% 0% 50% 0%)", scale: 1.08 }}
                    animate={{ clipPath: "inset(0% 0% 0% 0%)", scale: 1, transition: { duration: 0.55, ease: [0.76, 0, 0.24, 1] } }}
                    exit={{ opacity: 1, transition: { duration: 0.55 } }}
                  >
                    <Image
                      src={frame.image}
                      alt=""
                      fill
                      sizes="42vw"
                      className="graded object-cover"
                      style={{ objectPosition: frame.position }}
                    />
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
