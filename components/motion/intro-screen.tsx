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

// Full-screen PDYN intro, shown once per session before the landing page.
//
// The scene: the site's own ground (silver glint top-left, orange bloom
// upper-right). The bold white PDYN arrow enters from the left, dips, then
// sweeps up and out through the top-right corner, its tail chasing it off
// screen. The upper-right bloom swells as it exits, and the overlay fades
// into the landing page, whose hero bloom sits in the same corner.
//
// How it avoids flashes:
// - The overlay is server-rendered as a closed `popover="manual"` element.
//   Closed popovers are display:none, so with no JS (or for returning
//   visitors) it never shows.
// - An inline script right after it runs before first paint and opens it into
//   the top layer only for a first visit without reduced motion.
// - The animation is pure CSS, so it plays from first paint even if hydration
//   is slow. React only handles skip, finish, focus and the session flag.
// - Client-side navigations don't run the script; a layout effect opens the
//   popover before paint instead.
//
// Reduced motion: the intro is skipped entirely.
//
// DOM hook (AGENTS.md): sets `data-pdyn-intro="done"` on <html> when the intro
// ends or is skipped, and before first paint for returning visitors and
// reduced motion.

const SEEN_KEY = "pdyn-intro-seen";
const REDUCED = "(prefers-reduced-motion: reduce)";
/** Upper bound for the whole timeline, in case animationend never arrives. */
const FAILSAFE_MS = 3800;
const DONE_ATTR = "data-pdyn-intro";

function markIntroDone() {
  document.documentElement.setAttribute(DONE_ATTR, "done");
}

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
  return `(function(){var e=document.getElementById(${JSON.stringify(id)});if(!e)return;var p=false;try{p=!sessionStorage.getItem(${JSON.stringify(SEEN_KEY)})&&!matchMedia(${JSON.stringify(REDUCED)}).matches}catch(x){}if(!p){document.documentElement.setAttribute(${JSON.stringify(DONE_ATTR)},"done");e.style.display="none";return}if(e.showPopover){try{e.showPopover()}catch(x){}}})()`;
}

function focusPageHeading() {
  const target =
    document.querySelector<HTMLElement>("main h1") ?? document.querySelector<HTMLElement>("main");
  if (!target) return;
  if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
  target.focus({ preventScroll: true });
}

/** One arrow. All glow layers are drawn first and the white bodies on top,
 *  so the glow never tints the stroke. Every path shares the dash animation;
 *  every head shares the head animation, so they stay locked together. */
function Arrow({ d, head, variant }: { d: string; head: string; variant: "wide" | "tall" }) {
  const v = variant === "wide" ? styles.wide : styles.tall;
  return (
    <svg
      className={`${styles.scene} ${v}`}
      viewBox={variant === "wide" ? "0 0 1600 1000" : "0 0 1000 1600"}
      preserveAspectRatio="xMidYMid slice"
      fill="none"
    >
      {/* Soft glow: two wide, round-edged strokes in a light accent tint. */}
      <g className={styles.glowLayer} strokeLinejoin="round" strokeLinecap="round">
        <path className={`${styles.line} ${styles.haloOuter}`} d={d} pathLength={1000} />
        <path className={`${styles.line} ${styles.haloInner}`} d={d} pathLength={1000} />
        <g className={styles.head}>
          <path className={styles.haloOuter} d={head} />
          <path className={styles.haloInner} d={head} />
        </g>
      </g>
      {/* The heavy white stroke and the open, mitred PDYN arrowhead. */}
      <g strokeLinejoin="miter" strokeMiterlimit={4} strokeLinecap="butt">
        <path className={`${styles.line} ${styles.body}`} d={d} pathLength={1000} />
        <g className={styles.head}>
          <path className={styles.body} d={head} />
        </g>
      </g>
    </svg>
  );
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
    markIntroDone();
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

  // Returning visitor / reduced motion on a client-side navigation.
  useEffect(() => {
    if (mode === "skip") markIntroDone();
  }, [mode]);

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

  // Unmounted mid-intro (navigated away): never leave the page waiting.
  // Checked a tick later, so React's development double-run of effects
  // (unmount + immediate remount) doesn't end the intro early.
  useEffect(() => {
    const el = ref.current;
    if (!active || !el) return;
    return () => {
      window.setTimeout(() => {
        if (!el.isConnected) markIntroDone();
      }, 0);
    };
  }, [active]);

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
          <div className={`${styles.glow} ${styles.glint}`} />
          <div className={`${styles.glow} ${styles.bloom}`} />
          <div className={`${styles.glow} ${styles.ember}`} />

          {/* Landscape and portrait paths, so the dip stays on screen on phones. */}
          <Arrow variant="wide" d="M -220 560 L 560 790 L 1900 -260" head="M -46 -46 L 0 0 L -46 46" />
          <Arrow variant="tall" d="M -160 960 L 360 1130 L 1250 -180" head="M -40 -40 L 0 0 L -40 40" />

          <p className={styles.label}>
            <span className={styles.rule} />
            Padayon · Keep going
          </p>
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
