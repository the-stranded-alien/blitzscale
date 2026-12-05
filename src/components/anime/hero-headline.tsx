"use client";

import { Fragment, useEffect, useRef } from "react";
import Typography from "@mui/material/Typography";
import { createTimeline, stagger } from "animejs";
import { prefersReducedMotion } from "./use-reduced-motion";

type Word = { text: string; highlight?: boolean };

const words: Word[] = [
  { text: "IT" },
  { text: "that" },
  { text: "ships" },
  { text: "at" },
  { text: "blitz", highlight: true },
  { text: "speed." },
];

/**
 * The hero H1. Each word sits in a clipping mask and slams up into place,
 * then the orange marker wipes in behind "blitz" (anime.js timeline).
 */
export function HeroHeadline() {
  const ref = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const wordEls = root.querySelectorAll<HTMLElement>("[data-word]");
    const marker = root.querySelector<HTMLElement>("[data-marker]");

    if (prefersReducedMotion()) {
      wordEls.forEach((w) => (w.style.transform = "none"));
      if (marker) marker.style.transform = "none";
      return;
    }

    const tl = createTimeline({ defaults: { ease: "outExpo" } })
      .add(wordEls, { y: ["110%", "0%"], rotate: [7, 0], duration: 900, delay: stagger(70) }, 120)
      .add(marker!, { scaleX: [0, 1], duration: 520, ease: "inOutQuart" }, "-=450");

    return () => {
      tl.revert();
    };
  }, []);

  return (
    <Typography ref={ref} variant="h1" component="h1" className="mt-8" aria-label="IT that ships at blitz speed.">
      {words.map((word, i) => (
        <Fragment key={word.text}>
          <span aria-hidden className="inline-block overflow-hidden pb-[0.08em] align-bottom">
            <span
              data-word
              className={word.highlight ? "relative inline-block" : "inline-block"}
              style={{ transform: "translateY(110%)", transformOrigin: "0% 100%" }}
            >
              {word.highlight ? (
                <>
                  <span
                    data-marker
                    className="absolute inset-x-[-0.06em] bottom-[0.04em] top-[0.4em] bg-orange"
                    style={{ transform: "scaleX(0)", transformOrigin: "0% 50%" }}
                  />
                  <span className="relative">{word.text}</span>
                </>
              ) : (
                word.text
              )}
            </span>
          </span>
          {i < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </Typography>
  );
}
