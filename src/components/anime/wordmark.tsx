"use client";

import { useEffect, useRef } from "react";
import { animate, onScroll, stagger } from "animejs";
import { prefersReducedMotion } from "./use-reduced-motion";

const letters = "blitzscale".split("");

/** Giant footer wordmark: letters drop in on scroll and hop when hovered. */
export function Wordmark() {
  const ref = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const chars = el.querySelectorAll<HTMLElement>("[data-char]");
    if (prefersReducedMotion()) {
      chars.forEach((c) => (c.style.transform = "none"));
      return;
    }
    const intro = animate(chars, {
      y: ["-110%", "0%"],
      rotate: () => [Math.random() * 30 - 15, 0],
      duration: 900,
      delay: stagger(60),
      ease: "outBounce",
      autoplay: onScroll({ target: el, enter: "bottom-=20 top", repeat: false }),
    });
    const hop = (e: Event) => {
      animate(e.currentTarget as HTMLElement, {
        y: [0, "-18%", 0],
        rotate: [0, -6, 0],
        duration: 520,
        ease: "outQuad",
        composition: "blend",
      });
    };
    chars.forEach((c) => c.addEventListener("pointerenter", hop));
    return () => {
      chars.forEach((c) => c.removeEventListener("pointerenter", hop));
      intro.revert();
    };
  }, []);

  return (
    <p
      ref={ref}
      aria-label="Blitzscale"
      className="flex select-none justify-center overflow-hidden whitespace-nowrap pt-[1.5vw] font-display text-[13.5vw] font-black uppercase leading-[0.8] tracking-tighter text-orange"
    >
      {letters.map((char, i) => (
        <span key={i} data-char aria-hidden className="inline-block" style={{ transform: "translateY(-110%)" }}>
          {char}
        </span>
      ))}
    </p>
  );
}
