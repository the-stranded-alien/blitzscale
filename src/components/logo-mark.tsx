import type { SVGProps } from "react";

/**
 * The Blitzscale mark: a chunky bolt cut into an orange tile with an ink
 * border and a hard offset shadow. The same geometry ships as the favicon
 * (src/app/icon.svg, favicon.ico, apple-icon.png).
 */
export const BOLT_PATH = "M35 8 L15 35 H28 L23 56 L49 25 H35 L41 8 Z";

export function LogoMark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 64 64" fill="none" aria-hidden {...props}>
      <rect x="8" y="8" width="54" height="54" fill="#0b0b0b" />
      <rect x="2" y="2" width="54" height="54" fill="#ff5b1f" stroke="#0b0b0b" strokeWidth="4" />
      <path d={BOLT_PATH} transform="translate(-3 -3)" fill="#0b0b0b" />
    </svg>
  );
}
