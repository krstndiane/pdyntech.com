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
import Image from "next/image";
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
//
// DOM hooks (AGENTS.md):
// - Sets `data-pdyn-intro="done"` on <html> when the intro ends or is skipped,
//   and before first paint for returning visitors and reduced motion.
// - If the page has `[data-pdyn-hero-mark]` on screen, the mark flies to that
//   element's rect and crossfades into the original /brand/pdyn-mark.png, so
//   the last frame matches the hero. Otherwise the overlay simply fades.

const SEEN_KEY = "pdyn-intro-seen";
const REDUCED = "(prefers-reduced-motion: reduce)";
/** Upper bound for the whole timeline, in case animationend never arrives. */
const FAILSAFE_MS = 3600;
const DONE_ATTR = "data-pdyn-intro";
const HERO_MARK = "[data-pdyn-hero-mark]";
/** Pause between the tile snap and the flight to the hero. */
const LAND_DELAY_MS = 260;
const LAND_MS = 720;
const EASE_PDYN = "cubic-bezier(0.2, 0.7, 0.2, 1)";

function markIntroDone() {
  document.documentElement.setAttribute(DONE_ATTR, "done");
}

/** The hero mark's rect, if it is rendered and on screen. */
function heroMarkRect(): DOMRect | null {
  const r = document.querySelector<HTMLElement>(HERO_MARK)?.getBoundingClientRect();
  if (!r || r.width < 1 || r.height < 1) return null;
  if (r.bottom <= 0 || r.right <= 0 || r.top >= window.innerHeight || r.left >= window.innerWidth) {
    return null;
  }
  return r;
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

export function IntroScreen() {
  const id = useId();
  const ref = useRef<HTMLDivElement>(null);
  const markRef = useRef<HTMLDivElement>(null);
  const tileRef = useRef<HTMLDivElement>(null);
  const pngRef = useRef<HTMLDivElement>(null);
  const landing = useRef<"off" | "armed" | "flying">("off");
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
    // A skip mid-flight cancels the landing; the plain skip fade takes over.
    if (landing.current !== "off") {
      landing.current = "off";
      for (const a of ref.current?.getAnimations({ subtree: true }) ?? []) {
        if (a instanceof CSSAnimation) continue;
        a.cancel();
      }
    }
    setPhase((p) => (p === "play" ? "leaving" : p));
  }, []);

  /** Fly the mark onto the hero mark and dissolve everything else. */
  const land = useCallback(() => {
    if (landing.current !== "armed") return;
    const root = ref.current;
    const mark = markRef.current;
    const hero = heroMarkRect();
    if (!root || !mark) return;
    landing.current = "flying";

    const fadeOpts: KeyframeAnimationOptions = { duration: LAND_MS * 0.8, easing: "ease-out", fill: "forwards" };
    const others = root.querySelectorAll<HTMLElement>("[data-intro-fade]");

    if (!hero) {
      // Hero mark scrolled away or hidden: plain fade, as with no hook at all.
      root.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 500, easing: EASE_PDYN, fill: "forwards" })
        .finished.then(finish, () => {});
      return;
    }

    const m = mark.getBoundingClientRect();
    const dx = hero.left + hero.width / 2 - (m.left + m.width / 2);
    const dy = hero.top + hero.height / 2 - (m.top + m.height / 2);
    const k = hero.width / m.width;

    const flight = mark.animate(
      [{ transform: "none" }, { transform: `translate3d(${dx}px, ${dy}px, 0) scale(${k})` }],
      { duration: LAND_MS, easing: EASE_PDYN, fill: "forwards" },
    );
    // Vector tile -> original PNG over the last stretch of the flight.
    const swap: KeyframeAnimationOptions = { duration: LAND_MS * 0.45, delay: LAND_MS * 0.5, easing: "linear", fill: "forwards" };
    pngRef.current?.animate([{ opacity: 0 }, { opacity: 1 }], swap);
    tileRef.current?.animate([{ opacity: 1 }, { opacity: 0 }], swap);
    others.forEach((el) => el.animate([{ opacity: 1 }, { opacity: 0 }], fadeOpts));

    flight.finished.then(finish, () => {});
  }, [finish]);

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

  // Arm the landing if the page offers a hero mark. This replaces the CSS
  // fade-out (data-land), so it must happen before that fade starts.
  useEffect(() => {
    const root = ref.current;
    if (!active || !root || landing.current !== "off") return;
    if (!document.querySelector(HERO_MARK)) return;
    if (getComputedStyle(root).opacity !== "1") return; // CSS fade already running
    landing.current = "armed";
    root.dataset.land = "true";
    // Hydrated after the tile already snapped: go now.
    const snap = tileRef.current?.getAnimations()[0];
    if (!snap || snap.playState === "finished") window.setTimeout(land, 0);
  }, [active, land]);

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

  // Unmounted mid-intro (navigated away): never leave the page waiting.
  useEffect(() => {
    if (!active) return;
    return () => markIntroDone();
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
          else if (e.target === tileRef.current && landing.current === "armed") {
            window.setTimeout(land, LAND_DELAY_MS);
          }
        }}
        // The boot script may set inline styles / open state before hydration.
        suppressHydrationWarning
      >
        <div className={styles.stage} aria-hidden="true">
          <div className={styles.ground} data-intro-fade />
          <div className={`${styles.glow} ${styles.glowA}`} data-intro-fade />
          <div className={`${styles.glow} ${styles.glowB}`} data-intro-fade />
          <div className={`${styles.glow} ${styles.glowC}`} data-intro-fade />

          <div ref={markRef} className={styles.mark}>
            <div className={styles.bloom} data-intro-fade />
            <div className={styles.shade} data-intro-fade />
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
            <div ref={tileRef} className={styles.tile}>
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
            {/* The original mark, shown only at the end of a landing. */}
            <div ref={pngRef} className={styles.png}>
              <Image src="/brand/pdyn-mark.png" alt="" fill sizes="320px" loading="eager" draggable={false} />
            </div>
          </div>
        </div>

        <button
          type="button"
          data-intro-fade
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
