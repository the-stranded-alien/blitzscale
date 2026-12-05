"use client";

import { useEffect, useRef } from "react";
import Typography from "@mui/material/Typography";
import { animate, onScroll, splitText, stagger } from "animejs";
import { prefersReducedMotion } from "./use-reduced-motion";
import { cn } from "@/lib/utils";

/** Section H2 whose words rise out of clipping masks, one after another, when scrolled into view. */
export function SplitTitle({ children, className }: { children: string; className?: string }) {
  const ref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReducedMotion()) {
      el.style.opacity = "1";
      return;
    }
    const split = splitText(el, { words: { wrap: "clip" } });
    el.style.opacity = "1";
    const animation = animate(split.words, {
      y: ["110%", "0%"],
      rotate: [6, 0],
      duration: 750,
      delay: stagger(55),
      ease: "outExpo",
      autoplay: onScroll({ target: el, enter: "bottom-=40 top", repeat: false }),
    });
    return () => {
      animation.revert();
      split.revert();
    };
  }, [children]);

  return (
    <Typography ref={ref} variant="h2" color="text.primary" className={cn("text-balance", className)} style={{ opacity: 0 }}>
      {children}
    </Typography>
  );
}
