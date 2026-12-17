"use client";

import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import { InlineScript } from "./inline-script";
import styles from "./intro-screen.module.css";

// Full-screen PDYN intro, shown once per session before Home.
//
// How it avoids flashes:
// - The overlay is server-rendered as a closed `popover="manual"` element.
//   Closed popovers are display:none, so with no JS (or for returning visitors)
//   it never shows.
// - An inline script right after it runs before first paint and opens it into
//   the top layer only for a first visit without reduced motion. The top layer
//   sits above any header/stacking context the page may have.
// - The animation is pure CSS, so it plays from first paint even if hydration
//   is slow. React only handles skip, finish, focus and the session flag.
// - Client-side navigations don't run the script; a layout effect opens the
//   popover before paint instead.
//
// Reduced motion: the intro is skipped entirely.

const SEEN_KEY = "pdyn-intro-seen";
const REDUCED = "(prefers-reduced-motion: reduce)";
/** Upper bound for the whole timeline, in case animationend never arrives. */
const FAILSAFE_MS = 3600;

type Mode = "play" | "skip";
type Phase = "play" | "leaving" | "done";

function readMode(): Mode {
  try {
    if (sessionStorage.getItem(SEEN_KEY)) return "skip";
    if (window.matchMedia(REDUCED).matches) return "skip";
    return "play";
  } catch {
    return "skip";
  }
}

const noopSubscribe = () => () => {};

function bootScript(id: string) {
  // Keep in sync with readMode().
  return `(function(){var e=document.getElementById(${JSON.stringify(id)});if(!e)return;var p=false;try{p=!sessionStorage.getItem(${JSON.stringify(SEEN_KEY)})&&!matchMedia(${JSON.stringify(REDUCED)}).matches}catch(x){}if(!p){e.style.display="none";return}if(e.showPopover){try{e.showPopover()}catch(x){}}})()`;
}

function focusPageHeading() {
  const target =
    document.querySelector<HTMLElement>("main h1") ?? document.querySelector<HTMLElement>("main");
  if (!target) return;
  if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
  target.focus({ preventScroll: true });
}

export function IntroScreen() {
  const id = useId();
  const ref = useRef<HTMLDivElement>(null);
  // Server snapshot is "play" so the overlay markup is always in the HTML; the
  // boot script decides whether it actually opens.
  const mode = useSyncExternalStore(noopSubscribe, readMode, () => "play" as Mode);
  const [phase, setPhase] = useState<Phase>("play");
  const focusAfter = useRef(false);

  const active = mode === "play" && phase !== "done";

  const finish = useCallback(() => {
    try {
      sessionStorage.setItem(SEEN_KEY, "1");
    } catch {}
    const el = ref.current;
    const focusWasInside = !!el && el.contains(document.activeElement);
    setPhase("done");
    if (focusAfter.current || focusWasInside) requestAnimationFrame(focusPageHeading);
  }, []);

  const skip = useCallback((moveFocus: boolean) => {
    focusAfter.current = moveFocus;
    setPhase((p) => (p === "play" ? "leaving" : p));
  }, []);

  // Client-side navigation: the boot script didn't run, so open before paint.
  useLayoutEffect(() => {
    const el = ref.current;
    if (!active || !el?.showPopover) return;
    try {
      if (!el.matches(":popover-open")) el.showPopover();
    } catch {}
  }, [active]);

  useEffect(() => {
    if (!active) return;
    const el = ref.current;

    // Hydrated after the CSS timeline already ended (slow device): close now.
    if (el && getComputedStyle(el).visibility === "hidden") {
      finish();
      return;
    }

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" || e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        skip(true);
      } else if (e.key === "Tab") {
        // Let focus move on naturally; just get out of the way.
        skip(false);
      }
    };
    window.addEventListener("keydown", onKey);
    const failsafe = window.setTimeout(finish, FAILSAFE_MS);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.clearTimeout(failsafe);
    };
  }, [active, finish, skip]);

  if (!active) return null;

  return (
    <>
      <div
        id={id}
        ref={ref}
        popover="manual"
        className={styles.root}
        data-state={phase}
        onClick={() => skip(true)}
        onAnimationEnd={(e) => {
          if (e.target === e.currentTarget) finish();
        }}
        // The boot script may set inline styles / open state before hydration.
        suppressHydrationWarning
      >
        <div className={styles.stage} aria-hidden="true">
          <div className={`${styles.glow} ${styles.glowA}`} />
          <div className={`${styles.glow} ${styles.glowB}`} />
          <div className={`${styles.glow} ${styles.glowC}`} />

          <div className={styles.mark}>
            <div className={styles.bloom} />
            <div className={styles.shade} />
            <div className={styles.halo} />
            <svg className={styles.arrow} viewBox="0 0 600 600" fill="none">
              <g
                stroke="currentColor"
                strokeWidth={48}
                strokeLinejoin="miter"
                strokeMiterlimit={4}
              >
                <path className={styles.shaft} d="M138.5 226 L261.5 376 L437.5 199.5" />
                <g className={styles.headSettle}>
                  <path className={styles.head} d="M305 199.5 H437.5 V330" />
                </g>
              </g>
            </svg>
            <div className={styles.tile}>
              <svg viewBox="0 0 600 600" fill="none">
                <path
                  d="M138.5 226 L261.5 376 L437.5 199.5 M305 199.5 H437.5 V330"
                  stroke="currentColor"
                  strokeWidth={48}
                  strokeLinejoin="miter"
                  strokeMiterlimit={4}
                />
              </svg>
            </div>
          </div>
        </div>

        <button
          type="button"
          className={`${styles.skip} rounded-button border border-line-strong px-3 py-2 font-mono text-xs tracking-eyebrow text-muted uppercase transition-colors hover:border-fg hover:text-fg`}
          onClick={(e) => {
            e.stopPropagation();
            skip(true);
          }}
        >
          Skip intro
        </button>
      </div>
      <InlineScript html={bootScript(id)} />
    </>
  );
}
