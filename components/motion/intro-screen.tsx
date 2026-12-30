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
import { arrowSound } from "./sound";
import styles from "./intro-screen.module.css";

// Full-screen PDYN intro, shown once per session before the landing page.
//
// The scene: the real PDYN arrow, as large as the screen. It falls into the
// dip as a dark ember, then launches up, heating from orange to white. The
// camera pulls back, the white logo tile closes around it, and it lands on the
// hero's logo, pixel for pixel.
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
// DOM hooks (AGENTS.md):
// - Lands on `[data-pdyn-hero-mark]` when it is on screen; otherwise the
//   overlay fades (pure CSS, which is also the path if hydration is late).
// - Sets `data-pdyn-intro="done"` on <html> just as the ground starts to
//   clear, so the hero's entrance begins behind the overlay and plays once.
//   Also on skip, and before first paint for returning visitors and reduced
//   motion.

const SEEN_KEY = "pdyn-intro-seen";
const REDUCED = "(prefers-reduced-motion: reduce)";
/** Upper bound for the whole timeline, in case animationend never arrives. */
const FAILSAFE_MS = 4500;
const DONE_ATTR = "data-pdyn-intro";
/** Set while the timeline waits for the sound code to load. */
const HOLD_ATTR = "data-hold";
/** It never waits longer than this. */
const HOLD_MAX_MS = 2500;
/** Beat between the arrow arriving and the camera pulling back. */
const HOLD_MS = 200;
const FLIGHT_MS = 900;
const FLIGHT_EASE = "cubic-bezier(0.72, 0, 0.16, 1)";
/** Within the flight: the tile closes around the arrow, then the ground clears.
 *  Late enough that the arrow is nearly home, so two logos never show. */
const TILE_AT_MS = 480;
const CLEAR_AT_MS = 580;

/** The hero mark's rect, if it is rendered and on screen. */
function heroMarkRect(): DOMRect | null {
  const r = document.querySelector<HTMLElement>("[data-pdyn-hero-mark]")?.getBoundingClientRect();
  if (!r || r.width < 1 || r.bottom <= 0 || r.top >= window.innerHeight) return null;
  return r;
}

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
  return `(function(){var e=document.getElementById(${JSON.stringify(id)});if(!e)return;var p=false;try{p=!sessionStorage.getItem(${JSON.stringify(SEEN_KEY)})&&!matchMedia(${JSON.stringify(REDUCED)}).matches}catch(x){}if(!p){document.documentElement.setAttribute(${JSON.stringify(DONE_ATTR)},"done");e.style.display="none";return}try{if(localStorage.getItem("pdyn-sound")!=="off"){var c=new AudioContext();if(c.state==="running"){e.setAttribute(${JSON.stringify(HOLD_ATTR)},"");setTimeout(function(){e.removeAttribute(${JSON.stringify(HOLD_ATTR)})},${HOLD_MAX_MS})}c.close()}}catch(x){}if(e.showPopover){try{e.showPopover()}catch(x){}}})()`;
}

function focusPageHeading() {
  const target =
    document.querySelector<HTMLElement>("main h1") ?? document.querySelector<HTMLElement>("main");
  if (!target) return;
  if (!target.hasAttribute("tabindex")) target.setAttribute("tabindex", "-1");
  target.focus({ preventScroll: true });
}

// pdyn-mark.svg geometry (600 units, 48-unit mitred stroke), so the arrow
// matches the logo it lands on.
const SHAFT = "M138.5 226 L261.5 376 L437.5 199.5";
const HEAD = "M305 199.5 H437.5 V330";

export function IntroScreen() {
  const id = useId();
  const ref = useRef<HTMLDivElement>(null);
  const markRef = useRef<HTMLDivElement>(null);
  const tileRef = useRef<HTMLDivElement>(null);
  const headRef = useRef<SVGGElement>(null);
  const landing = useRef<"off" | "armed" | "flying">("off");
  const heat = useId();
  // Server snapshot is "play" so the overlay markup is always in the HTML; the
  // boot script decides whether it actually opens.
  const mode = useSyncExternalStore(noopSubscribe, readMode, () => "play" as Mode);
  const [phase, setPhase] = useState<Phase>("play");
  const focusAfter = useRef(false);
  const sound = useRef<ReturnType<typeof arrowSound> | null>(null);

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
    // Already landing: hurry it along instead of cutting it off.
    if (landing.current === "flying") {
      for (const a of ref.current?.getAnimations({ subtree: true }) ?? []) a.updatePlaybackRate(3);
      return;
    }
    landing.current = "off";
    sound.current?.stop();
    markIntroDone();
    setPhase((p) => (p === "play" ? "leaving" : p));
  }, []);

  /** Pull back: fly the arrow onto the hero mark while the ground clears. */
  const land = useCallback(() => {
    const root = ref.current;
    const mark = markRef.current;
    if (landing.current !== "armed" || !root || !mark) return;
    const hero = heroMarkRect();
    if (!hero) {
      skip(false); // Mark scrolled away: plain fade.
      return;
    }
    landing.current = "flying";
    sound.current?.snap(TILE_AT_MS);
    const m = mark.getBoundingClientRect();
    const dx = hero.left + hero.width / 2 - (m.left + m.width / 2);
    const dy = hero.top + hero.height / 2 - (m.top + m.height / 2);
    const end = `translate3d(${dx}px, ${dy}px, 0) scale(${hero.width / m.width})`;
    mark.animate([{ transform: "none" }, { transform: end }], { duration: FLIGHT_MS, easing: FLIGHT_EASE, fill: "forwards" });
    tileRef.current?.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 200, delay: TILE_AT_MS, easing: "ease-out", fill: "forwards" });
    const clear: KeyframeAnimationOptions = { duration: 440, delay: CLEAR_AT_MS, easing: "ease-out", fill: "forwards" };
    root.querySelectorAll("[data-intro-fade]").forEach((el) => {
      el.animate([{ opacity: getComputedStyle(el).opacity }, { opacity: 0 }], clear);
    });
    window.setTimeout(markIntroDone, CLEAR_AT_MS - 60);
    // Sitting exactly on the hero's own logo now, so this swap is invisible.
    mark
      .animate([{ opacity: 1 }, { opacity: 0 }], { duration: 120, delay: CLEAR_AT_MS + 440, fill: "forwards" })
      .finished.then(finish, () => {});
  }, [finish, skip]);

  // Score the arrow. Started once, and left to ring out after the overlay goes.
  useEffect(() => {
    if (!active || sound.current) return;
    ref.current?.removeAttribute(HOLD_ATTR);
    const shaft = ref.current?.querySelector(`.${styles.shaft}`)?.getAnimations()[0];
    const at = Number(shaft?.currentTime ?? 0);
    // The arrow has already landed (slow hydration): stay quiet.
    if (at >= 1400) return;
    const start = performance.now() - at;
    sound.current = arrowSound(() => performance.now() - start);
  }, [active]);

  // Arm the landing, which replaces the CSS fade (data-land). Too late if that
  // fade is already running (slow hydration): then just let it finish.
  useEffect(() => {
    const root = ref.current;
    if (!active || !root || landing.current !== "off" || !heroMarkRect()) return;
    if (getComputedStyle(root).opacity !== "1") return;
    landing.current = "armed";
    root.dataset.land = "true";
    if (headRef.current?.getAnimations().every((a) => a.playState === "finished")) land();
  }, [active, land]);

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
          else if (e.target === headRef.current) window.setTimeout(land, HOLD_MS);
        }}
        // The boot script may set inline styles / open state before hydration.
        suppressHydrationWarning
      >
        <div className={styles.stage} aria-hidden="true">
          <div className={styles.ground} data-intro-fade>
            <div className={`${styles.glow} ${styles.glint}`} />
            <div className={`${styles.glow} ${styles.bloom}`} />
            <div className={styles.grain} />
          </div>

          <div ref={markRef} className={styles.mark}>
            <div className={styles.camera}>
              {/* Light the arrow throws; blurred once, only its opacity moves. */}
              <svg className={styles.aura} viewBox="0 0 600 600" fill="none" data-intro-fade>
                <path d={`${SHAFT} ${HEAD}`} stroke={`url(#${heat})`} />
              </svg>
              <svg className={styles.arrow} viewBox="0 0 600 600" fill="none">
                <defs>
                  {/* x runs along the arrow, so this heats it from tail to tip. */}
                  <linearGradient id={heat} gradientUnits="userSpaceOnUse" x1="120" y1="0" x2="440" y2="0">
                    <stop offset="0" className={styles.heat0} />
                    <stop offset="0.24" className={styles.heat1} />
                    <stop offset="0.45" className={styles.heat2} />
                    <stop offset="0.68" className={styles.heat3} />
                    <stop offset="0.9" className={styles.heat4} />
                  </linearGradient>
                </defs>
                <g stroke={`url(#${heat})`}>
                  <path className={styles.shaft} d={SHAFT} />
                  <g ref={headRef} className={styles.head}>
                    <path d={HEAD} />
                    {/* Launches orange, like the line it leaves, and heats up. */}
                    <path className={styles.cold} d={HEAD} />
                  </g>
                </g>
              </svg>
              {/* The finished logo (white tile, ink arrow), for the landing. */}
              <div ref={tileRef} className={styles.tile}>
                <svg viewBox="0 0 600 600" fill="none">
                  <path d={SHAFT} />
                  <path d={HEAD} />
                </svg>
              </div>
            </div>
          </div>

          <p className={styles.label} data-intro-fade>
            <span className={styles.rule} />
            Padayon · Keep going
          </p>
        </div>

        <button
          type="button"
          data-intro-fade
          className={`${styles.skip} px-3 py-2 font-mono text-xs tracking-eyebrow text-muted uppercase transition-colors hover:text-fg`}
          onClick={(e) => {
            e.stopPropagation();
            skip(true);
          }}
        >
          Skip
        </button>
      </div>
      <InlineScript html={bootScript(id)} />
    </>
  );
}
