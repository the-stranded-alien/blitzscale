"use client";

import { useEffect, useRef } from "react";
import { animate } from "animejs";
import { prefersReducedMotion } from "./use-reduced-motion";
import { cn } from "@/lib/utils";

/** A sticker that sways gently between two angles, forever. */
export function Wobble({
  children,
  className,
  from = -4,
  to = 5,
  duration = 2400,
}: {
  children: React.ReactNode;
  className?: string;
  from?: number;
  to?: number;
  duration?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReducedMotion()) return;
    const animation = animate(el, {
      rotate: [from, to],
      duration,
      ease: "inOutSine",
      alternate: true,
      loop: true,
    });
    return () => {
      animation.revert();
    };
  }, [from, to, duration]);

  return (
    <div ref={ref} className={cn("will-change-transform", className)} style={{ transform: `rotate(${from}deg)` }}>
      {children}
    </div>
  );
}
