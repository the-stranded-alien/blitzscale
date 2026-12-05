"use client";

import { useEffect, useRef } from "react";
import { animate, onScroll, scrambleText } from "animejs";
import { prefersReducedMotion } from "./use-reduced-motion";

/** Text that decodes itself from random glyphs when scrolled into view. */
export function Scramble({ children, className }: { children: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const animation = animate(el, {
      innerHTML: scrambleText({ text: children }),
      duration: 900,
      ease: "linear",
      autoplay: onScroll({ target: el, enter: "bottom-=40 top", repeat: false }),
    });
    return () => {
      animation.revert();
    };
  }, [children]);

  return (
    <span ref={ref} className={className} aria-label={children}>
      {children}
    </span>
  );
}
