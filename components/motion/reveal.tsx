"use client";

import { useEffect, useLayoutEffect, useRef, type ReactNode } from "react";

// Fade + 16px rise when the element scrolls into view, played once.
//
// The server HTML is always fully visible. On the client we only hide elements
// that are still below the fold, so nothing that was already painted blinks
// out during hydration. No JS, or prefers-reduced-motion: stays visible.

export type RevealProps = {
  children: ReactNode;
  /** Stagger delay in milliseconds. */
  delay?: number;
  className?: string;
};

const RISE_PX = 16;
const DURATION_MS = 700;

// True once the first commit (hydration) has run. Reveals mounted after that
// come from a client-side navigation: nothing was painted yet, so even
// in-view elements can animate.
let hydrated = false;

export function Reveal({ children, delay = 0, className }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  // Decided on first run only, so an effect re-run (StrictMode, delay change)
  // can't start animating something that was already painted in view.
  const mountedAfterHydration = useRef<boolean | null>(null);

  // Layout effect: hide below-fold elements before the browser paints them.
  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (typeof IntersectionObserver === "undefined") return;

    mountedAfterHydration.current ??= hydrated;
    const rect = el.getBoundingClientRect();
    const belowFold = rect.top > window.innerHeight;
    if (!mountedAfterHydration.current && !belowFold) return; // already painted in view

    const { style } = el;
    style.opacity = "0";
    style.transform = `translate3d(0, ${RISE_PX}px, 0)`;

    let cleanupEnd: (() => void) | undefined;
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return;
        io.disconnect();
        style.willChange = "opacity, transform";
        style.transition = [
          `opacity ${DURATION_MS}ms var(--pdyn-ease-out) ${delay}ms`,
          `transform ${DURATION_MS}ms var(--pdyn-ease-out) ${delay}ms`,
        ].join(", ");
        // Next frame so the hidden state is committed before transitioning out of it.
        requestAnimationFrame(() => {
          style.opacity = "";
          style.transform = "";
        });
        const done = (e: TransitionEvent) => {
          if (e.target !== el || e.propertyName !== "opacity") return;
          style.transition = "";
          style.willChange = "";
          el.removeEventListener("transitionend", done);
        };
        el.addEventListener("transitionend", done);
        cleanupEnd = () => el.removeEventListener("transitionend", done);
      },
      { rootMargin: "0px 0px -10% 0px" },
    );
    io.observe(el);

    return () => {
      io.disconnect();
      cleanupEnd?.();
      style.opacity = "";
      style.transform = "";
      style.transition = "";
      style.willChange = "";
    };
  }, [delay]);

  useEffect(() => {
    hydrated = true;
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
