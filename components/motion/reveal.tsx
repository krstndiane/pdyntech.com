import type { ReactNode } from "react";

// STUB — owned by feat/motion (Claude). Keep the export name and props stable.
// Used by feat/pages to wrap sections/cards that should fade up on scroll.
// Real version: fade + ~16px rise when scrolled into view, once; `delay` in ms
// for staggering; no motion (render visible) under prefers-reduced-motion.

export type RevealProps = {
  children: ReactNode;
  /** Stagger delay in milliseconds. */
  delay?: number;
  className?: string;
};

export function Reveal({ children, className }: RevealProps) {
  return <div className={className}>{children}</div>;
}
