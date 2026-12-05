"use client";

import { useEffect, useRef } from "react";
import { animate, utils } from "animejs";
import DotGrid from "@/components/reactbits/DotGrid";
import { prefersReducedMotion } from "./use-reduced-motion";

// Outlined shapes in tones just darker than the paper, so the page moves without competing with content.
const shapes = [
  { kind: "square", size: 120, top: "12%", left: "6%" },
  { kind: "circle", size: 90, top: "28%", left: "84%" },
  { kind: "plus", size: 70, top: "52%", left: "12%" },
  { kind: "bolt", size: 110, top: "68%", left: "78%" },
  { kind: "square", size: 70, top: "84%", left: "40%" },
  { kind: "circle", size: 150, top: "6%", left: "56%" },
  { kind: "plus", size: 54, top: "40%", left: "48%" },
  { kind: "bolt", size: 80, top: "90%", left: "8%" },
] as const;

const stroke = "#e0d5c0";

function Shape({ kind, size }: { kind: (typeof shapes)[number]["kind"]; size: number }) {
  const common = { width: size, height: size, viewBox: "0 0 64 64", fill: "none", stroke, strokeWidth: 4 };
  switch (kind) {
    case "square":
      return (
        <svg {...common}>
          <rect x="6" y="6" width="52" height="52" />
          <rect x="14" y="14" width="52" height="52" strokeDasharray="6 6" />
        </svg>
      );
    case "circle":
      return (
        <svg {...common}>
          <circle cx="32" cy="32" r="26" />
          <circle cx="32" cy="32" r="12" />
        </svg>
      );
    case "plus":
      return (
        <svg {...common}>
          <path d="M32 6v52M6 32h52" strokeWidth={8} />
        </svg>
      );
    case "bolt":
      return (
        <svg {...common}>
          <path d="M35 8 L15 35 H28 L23 56 L49 25 H35 L41 8 Z" strokeLinejoin="round" />
        </svg>
      );
  }
}

/** Fixed, page-wide animated backdrop: an interactive dot field plus slowly drifting shapes. */
export function AnimatedBackground() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root || prefersReducedMotion()) return;
    const animations = [...root.querySelectorAll<HTMLElement>("[data-drift]")].map((el, i) =>
      animate(el, {
        x: [0, utils.random(-90, 90)],
        y: [0, utils.random(-120, 120)],
        rotate: [0, utils.random(-60, 60)],
        duration: utils.random(14000, 24000),
        delay: i * 300,
        ease: "inOutSine",
        alternate: true,
        loop: true,
      }),
    );
    return () => animations.forEach((a) => a.revert());
  }, []);

  return (
    <div ref={ref} aria-hidden className="pointer-events-none fixed inset-0 -z-10 overflow-hidden">
      <DotGrid
        dotSize={4}
        gap={26}
        baseColor="#d8ccb4"
        activeColor="#ff5b1f"
        proximity={150}
        shockRadius={260}
        shockStrength={4}
        swell={0.6}
        glow={0}
      />
      {shapes.map((shape, i) => (
        <div key={i} data-drift className="absolute" style={{ top: shape.top, left: shape.left }}>
          <Shape kind={shape.kind} size={shape.size} />
        </div>
      ))}
    </div>
  );
}
