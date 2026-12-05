"use client";

import { useEffect, useRef } from "react";
import { animate, onScroll } from "animejs";
import { prefersReducedMotion } from "@/components/anime/use-reduced-motion";

type Variant = "rise" | "pop";

const from: Record<Variant, { y: number; rotate: number; scale: number }> = {
  rise: { y: 24, rotate: 0, scale: 1 },
  pop: { y: 48, rotate: -2.5, scale: 0.94 },
};

/**
 * Scroll-triggered entrance, driven by anime.js.
 * "rise" settles text into place; "pop" drops a brutal card in with a little overshoot.
 */
export function Reveal({
  children,
  delay = 0,
  className,
  variant = "rise",
}: {
  children: React.ReactNode;
  /** Seconds, kept for call-site compatibility. */
  delay?: number;
  className?: string;
  variant?: Variant;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReducedMotion()) {
      el.style.opacity = "1";
      return;
    }
    const start = from[variant];
    const animation = animate(el, {
      opacity: [0, 1],
      y: [start.y, 0],
      rotate: [start.rotate, 0],
      scale: [start.scale, 1],
      duration: variant === "pop" ? 720 : 560,
      delay: delay * 1000,
      ease: variant === "pop" ? "outBack(1.4)" : "outExpo",
      autoplay: onScroll({ target: el, enter: "bottom-=60 top", repeat: false }),
    });
    return () => {
      animation.revert();
    };
  }, [delay, variant]);

  return (
    <div ref={ref} className={className} style={{ opacity: 0 }}>
      {children}
    </div>
  );
}
