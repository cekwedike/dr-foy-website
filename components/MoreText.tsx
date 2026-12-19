"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";

/**
 * Shows the opening of a longer text and keeps the rest one click away,
 * so a page carries the full story without asking anyone to read it all.
 */
export default function MoreText({ children, collapsedHeight = "8.5em" }: { children: ReactNode; collapsedHeight?: string }) {
  const id = useId();
  const innerRef = useRef<HTMLDivElement>(null);
  const [open, setOpen] = useState(false);
  const [overflows, setOverflows] = useState(true);
  const [fullHeight, setFullHeight] = useState<number | null>(null);

  useEffect(() => {
    const el = innerRef.current;
    if (!el) return;
    const measure = () => {
      setFullHeight(el.scrollHeight);
      const collapsed = parseFloat(getComputedStyle(el).fontSize) * parseFloat(collapsedHeight);
      setOverflows(el.scrollHeight > collapsed + 8);
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el);
    return () => observer.disconnect();
  }, [collapsedHeight]);

  const collapsed = overflows && !open;

  return (
    <div>
      <div
        id={id}
        className="relative overflow-hidden transition-[max-height] duration-500 ease-settle motion-reduce:transition-none"
        style={{ maxHeight: collapsed ? collapsedHeight : fullHeight ? `${fullHeight}px` : "none" }}
      >
        <div ref={innerRef}>{children}</div>
        {collapsed ? (
          <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black to-transparent" />
        ) : null}
      </div>
      {overflows ? (
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          onClick={() => setOpen((value) => !value)}
          className="line-link mt-4 text-[0.9375rem] font-semibold text-white"
        >
          {open ? "Show less" : "Read more"}
        </button>
      ) : null}
    </div>
  );
}
