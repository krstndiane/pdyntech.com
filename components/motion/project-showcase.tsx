"use client";

import { useCallback, useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import type { Project } from "@/content/projects";
import { ProjectCardFace } from "./project-card";
import { ProjectPanel } from "./project-panel";
import styles from "./project-showcase.module.css";

// 3D carousel of tilted perspective cards (sybiome.com feel, in black + orange).
//
// One continuous value, `pos` (in slide units), drives everything. A single
// rAF loop springs `pos` toward an integer `target`, adds a slow per-card
// float, and writes transform/opacity straight to the slides; React state
// only changes when the active slide changes. No animation library.
//
// Inside a scroll stage (closest `[data-pdyn-scroll-stage]` ancestor, see
// AGENTS.md "DOM hooks"), page scroll is the single source of truth: the
// stage's progress (0 when it pins, 1 when it unpins) maps to `pos`, so
// scrolling brings each project to the front in order. No timed advance and no
// drag there; arrows and dots scroll the page to the matching point. Outside a
// stage it auto-advances on a timer and can be dragged.
//
// Reduced motion: CSS turns the stage into a snap-scroll row from first paint
// and the loop never starts.

export type ProjectShowcaseProps = { projects: Project[] };

const AUTO_ADVANCE_S = 4.5;
const STAGE_ATTR = "[data-pdyn-scroll-stage]";
/** Share of stage progress held still at each end, so Sinag and Sailo rest. */
const STAGE_HOLD = 0.06;
/** How fast `pos` follows scroll inside a stage (1/s); smooths wheel steps. */
const STAGE_FOLLOW = 9;
const DRAG_THRESHOLD_PX = 6;
const SPRING_K = 90;
const SPRING_C = 2 * Math.sqrt(SPRING_K) * 0.8; // slightly under-damped: a soft settle

const REDUCED_Q = "(prefers-reduced-motion: reduce)";
const MOBILE_Q = "(max-width: 639px)";

function subscribeReduced(cb: () => void) {
  const mq = window.matchMedia(REDUCED_Q);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
}
const getReduced = () => window.matchMedia(REDUCED_Q).matches;
const getReducedServer = () => false;

const mod = (a: number, n: number) => ((a % n) + n) % n;
/** Signed distance wrapped into [-n/2, n/2). */
const wrap = (d: number, n: number) => mod(d + n / 2, n) - n / 2;
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

/** Stage progress -> slide position in [0, n-1], with a short hold at each end. */
const stageToPos = (p: number, n: number) =>
  clamp((p - STAGE_HOLD) / (1 - 2 * STAGE_HOLD), 0, 1) * (n - 1);
const posToStage = (pos: number, n: number) =>
  STAGE_HOLD + (n > 1 ? pos / (n - 1) : 0) * (1 - 2 * STAGE_HOLD);

/** Fraction of a card width between neighbouring slides. */
const spreadFor = (mobile: boolean) => (mobile ? 0.74 : 0.98);

/**
 * Pose for a slide `d` slots from centre at time `t` (s).
 * `sc` is the scroll hand-off in [-1, 1]: 0 while the stage is centred in the
 * viewport, -1 as it enters from below, +1 as it leaves through the top.
 * Translations are % of the slide's own box, so no measuring is needed.
 */
function pose(d: number, t: number, i: number, mobile: boolean, sc = 0) {
  const a = Math.abs(d);
  const s = Math.sign(d);
  const near = Math.min(a, 1);
  const tilt = mobile ? 0.55 : 1;
  const spread = spreadFor(mobile);

  // Shared "camera" sway: every card turns and shifts together, so the whole
  // field reads as one slow orbit (the reference), not cards bobbing alone.
  const orbit = Math.sin(t * 0.21);
  const camYaw = orbit * 5 * tilt;
  const camPitch = Math.sin(t * 0.17 + 1) * 2.5 * tilt;

  // Scroll hand-off: the field disperses, sinks back and fades as it leaves.
  const depth = Math.abs(sc);
  const disperse = 1 + depth * 0.35;

  const x = (s * (a <= 1 ? a * spread : spread + (a - 1) * spread * 0.4) * 100 - orbit * 3) * disperse;
  const z = -a * (mobile ? 240 : 400) + d * orbit * 60 - depth * (mobile ? 260 : 420);
  const y = Math.sin(t * 0.6 + i * 0.9) * 1.5 - sc * 14; // % of height
  // Centre card: tilted toward the viewer like the reference. Sides: turned inward.
  const ry = (-8 * (1 - near) - s * Math.min(a, 1.6) * 38) * tilt + Math.sin(t * 0.35 + i * 2.1) * 2.5 + camYaw;
  const rx = (9 * (1 - near) + 4 * near) * tilt + Math.sin(t * 0.5 + i * 1.3) * 2 + camPitch + sc * 10 * tilt;
  const rz = (-3 * (1 - near) + s * 2 * near) * tilt + Math.sin(t * 0.42 + i) * 1;
  const scale = 1 - 0.3 * Math.min(a, 1.5);
  // Cards stay solid within one slot of the front (depth comes from scale
  // and Z), then fade out by two slots, where the wrap-around flips sides.
  const base = a <= 1 ? 1 : Math.max(0, 1 - (a - 1) * 1.6);
  const opacity = base * (1 - 0.85 * depth ** 1.5);

  return {
    transform: `translate(-50%, -50%) translate3d(${x.toFixed(2)}%, ${y.toFixed(2)}%, ${z.toFixed(1)}px) rotateY(${ry.toFixed(2)}deg) rotateX(${rx.toFixed(2)}deg) rotateZ(${rz.toFixed(2)}deg) scale(${scale.toFixed(3)})`,
    opacity: Number(opacity.toFixed(3)),
    zIndex: 10 - Math.round(a * 3),
  };
}

type Sim = {
  pos: number;
  vel: number;
  target: number;
  idle: number;
  t: number;
  /** Scroll hand-off in [-1, 1]; see `pose`. */
  scroll: number;
  /** Closest scroll-stage ancestor, if any. */
  stage: HTMLElement | null;
  /** That stage's progress in [0, 1]. */
  stageP: number;
  active: number;
  hover: boolean;
  focus: boolean;
  paused: boolean;
  open: boolean;
  dragging: boolean;
  /** Pointer travelled past the drag threshold: swallow the click that follows. */
  moved: boolean;
};

export function ProjectShowcase({ projects }: ProjectShowcaseProps) {
  const n = projects.length;
  const slidesId = useId();
  const reduced = useSyncExternalStore(subscribeReduced, getReduced, getReducedServer);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const [focusWithin, setFocusWithin] = useState(false);

  const rootRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const slideRefs = useRef<(HTMLDivElement | null)[]>([]);
  const cardRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [openIdx, setOpenIdx] = useState<number | null>(null);
  const sim = useRef<Sim>({
    pos: 0,
    vel: 0,
    target: 0,
    idle: 0,
    t: 0,
    scroll: 0,
    stage: null,
    stageP: 0,
    active: 0,
    hover: false,
    focus: false,
    paused: false,
    open: false,
    dragging: false,
    moved: false,
  });

  useEffect(() => {
    sim.current.paused = paused;
  }, [paused]);

  // ---- Animation loop -------------------------------------------------------
  useEffect(() => {
    const root = rootRef.current;
    if (reduced || !root || n === 0) return;
    const s = sim.current;
    const mobileMq = window.matchMedia(MOBILE_Q);
    let raf = 0;
    let last = 0;
    let onScreen = false;

    const frame = (now: number) => {
      const dt = last ? Math.min((now - last) / 1000, 1 / 30) : 0;
      last = now;
      s.t += dt;

      if (s.stage) {
        // Scroll drives position; ease toward it so wheel steps don't jump.
        s.target = stageToPos(s.stageP, n);
        s.pos += (s.target - s.pos) * (1 - Math.exp(-STAGE_FOLLOW * dt));
        s.vel = 0;
      } else if (s.hover || s.focus || s.paused || s.open || s.dragging) {
        s.idle = 0;
      } else if ((s.idle += dt) >= AUTO_ADVANCE_S) {
        s.idle = 0;
        s.target += 1;
      }

      if (!s.stage && !s.dragging) {
        s.vel += (SPRING_K * (s.target - s.pos) - SPRING_C * s.vel) * dt;
        s.pos += s.vel * dt;
      }

      // Panel open: freeze the stage behind it (nothing visible to animate).
      if (s.open) {
        raf = requestAnimationFrame(frame);
        return;
      }

      const mobile = mobileMq.matches;
      for (let i = 0; i < n; i++) {
        const el = slideRefs.current[i];
        if (!el) continue;
        const p = pose(wrap(i - s.pos, n), s.t, i, mobile, s.scroll);
        el.style.transform = p.transform;
        el.style.opacity = String(p.opacity);
        el.style.zIndex = String(p.zIndex);
      }

      const a = mod(Math.round(s.pos), n);
      if (a !== s.active) {
        s.active = a;
        setActive(a);
      }
      raf = requestAnimationFrame(frame);
    };

    const sync = () => {
      const run = onScreen && !document.hidden;
      if (run && !raf) {
        last = 0;
        raf = requestAnimationFrame(frame);
      } else if (!run && raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    };

    // Read geometry in scroll/resize handlers (before rAF writes), never
    // inside the frame, so the loop stays write-only.
    s.stage = root.parentElement?.closest<HTMLElement>(STAGE_ATTR) ?? null;
    const measure = () => {
      const vh = window.innerHeight || 1;
      const stage = s.stage;
      if (stage) {
        const r = stage.getBoundingClientRect();
        const travel = Math.max(r.height - vh, 1);
        s.stageP = clamp(-r.top / travel, 0, 1);
        // Entering before the pin, leaving after the unpin; still while pinned.
        s.scroll =
          r.top > 0
            ? -clamp(r.top / (vh * 0.6), 0, 1)
            : r.bottom < vh
              ? clamp((vh - r.bottom) / (vh * 0.6), 0, 1)
              : 0;
      } else {
        const r = root.getBoundingClientRect();
        const centre = r.top + r.height / 2;
        s.scroll = clamp((vh / 2 - centre) / (vh * 0.6), -1, 1);
      }
    };
    measure();
    if (s.stage) {
      // Start on the scroll position, not on slide 0, when loading mid-stage.
      s.pos = s.target = stageToPos(s.stageP, n);
    }

    const io = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      if (onScreen) measure();
      sync();
    });
    io.observe(root);
    document.addEventListener("visibilitychange", sync);
    window.addEventListener("scroll", measure, { passive: true });
    window.addEventListener("resize", measure, { passive: true });

    return () => {
      io.disconnect();
      s.stage = null;
      document.removeEventListener("visibilitychange", sync);
      window.removeEventListener("scroll", measure);
      window.removeEventListener("resize", measure);
      cancelAnimationFrame(raf);
      raf = 0;
    };
  }, [n, reduced]);

  // ---- Navigation -----------------------------------------------------------
  /** Inside a stage: scroll the page so slide `i` sits in front. */
  const scrollStageTo = useCallback(
    (i: number) => {
      const stage = sim.current.stage;
      if (!stage) return;
      const r = stage.getBoundingClientRect();
      const travel = Math.max(r.height - window.innerHeight, 0);
      const top = window.scrollY + r.top + posToStage(clamp(i, 0, n - 1), n) * travel;
      window.scrollTo({ top, behavior: "smooth" });
    },
    [n],
  );

  const step = useCallback(
    (by: number) => {
      const s = sim.current;
      if (s.stage) {
        scrollStageTo(clamp(Math.round(s.target) + by, 0, n - 1));
        return;
      }
      s.target = Math.round(s.target) + by;
      s.idle = 0;
    },
    [n, scrollStageTo],
  );

  const goTo = useCallback(
    (i: number) => {
      const s = sim.current;
      if (s.stage) {
        scrollStageTo(i);
        return;
      }
      const from = Math.round(s.target);
      s.target = from + wrap(i - from, n);
      s.idle = 0;
    },
    [n, scrollStageTo],
  );

  // ---- Expand panel -----------------------------------------------------------
  const openPanel = (i: number) => {
    sim.current.open = true;
    // The panel grows out of this card; hide it so the morph reads as one object.
    if (!reduced) cardRefs.current[i]?.style.setProperty("opacity", "0");
    setOpenIdx(i);
  };

  const getOrigin = useCallback(
    () => (openIdx === null ? null : cardRefs.current[openIdx]),
    [openIdx],
  );

  const onPanelClosed = useCallback(() => {
    const card = openIdx === null ? null : cardRefs.current[openIdx];
    card?.style.removeProperty("opacity");
    sim.current.open = false;
    setOpenIdx(null);
    card?.focus({ preventScroll: true });
  }, [openIdx]);

  const onCardClick = (i: number) => {
    if (sim.current.moved) return;
    if (reduced || i === sim.current.active) openPanel(i);
    else goTo(i);
  };

  // ---- Drag / swipe with momentum and snap ----------------------------------
  const drag = useRef({ down: false, id: 0, x0: 0, pos0: 0, lastX: 0, lastT: 0, v: 0 });

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    // In a stage the page scroll is the input; no horizontal drag.
    if (reduced || sim.current.stage || (e.pointerType === "mouse" && e.button !== 0)) return;
    // Mouse: no text selection or focus-on-press while dragging cards.
    if (e.pointerType === "mouse") e.preventDefault();
    const s = sim.current;
    s.moved = false;
    drag.current = { down: true, id: e.pointerId, x0: e.clientX, pos0: s.pos, lastX: e.clientX, lastT: e.timeStamp, v: 0 };
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const g = drag.current;
    const s = sim.current;
    if (!g.down || e.pointerId !== g.id) return;
    const dx = e.clientX - g.x0;
    if (!s.dragging) {
      if (Math.abs(dx) < DRAG_THRESHOLD_PX) return;
      s.dragging = true;
      s.moved = true;
      s.vel = 0;
      // Capture only once it's a real drag, so plain taps still click the card.
      viewportRef.current?.setPointerCapture(e.pointerId);
      viewportRef.current?.setAttribute("data-dragging", "true");
    }
    const cardW = slideRefs.current[0]?.offsetWidth || 400;
    const px = cardW * spreadFor(window.matchMedia(MOBILE_Q).matches);
    s.pos = g.pos0 - dx / px;
    const dt = Math.max((e.timeStamp - g.lastT) / 1000, 1 / 120);
    const v = -(e.clientX - g.lastX) / px / dt;
    g.v = g.v * 0.7 + v * 0.3;
    g.lastX = e.clientX;
    g.lastT = e.timeStamp;
  };

  const endDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    const g = drag.current;
    const s = sim.current;
    if (!g.down || e.pointerId !== g.id) return;
    g.down = false;
    if (!s.dragging) return;
    s.dragging = false;
    viewportRef.current?.removeAttribute("data-dragging");
    const v = clamp(g.v, -8, 8);
    const projected = s.pos + v * 0.2;
    s.target = Math.round(clamp(projected, s.pos - 1.5, s.pos + 1.5));
    s.vel = v;
    s.idle = 0;
    // The click that ends a drag lands right after pointerup; ignore just that one.
    setTimeout(() => {
      s.moved = false;
    }, 0);
  };

  // ---- Render ---------------------------------------------------------------
  const onKeyDown = (e: React.KeyboardEvent) => {
    if (reduced || openIdx !== null) return;
    if (e.key === "ArrowRight") {
      e.preventDefault();
      step(1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      step(-1);
    }
  };

  const current = projects[active];
  const live = paused || focusWithin ? "polite" : "off";

  return (
    <section
      ref={rootRef}
      aria-roledescription="carousel"
      aria-label="PDYN projects"
      className={`${styles.root} relative isolate overflow-hidden rounded-panel border border-line bg-[radial-gradient(ellipse_at_50%_45%,var(--pdyn-surface-2),var(--pdyn-void)_72%)]`}
      onKeyDown={onKeyDown}
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") sim.current.hover = true;
      }}
      onPointerLeave={() => {
        sim.current.hover = false;
      }}
      onFocus={() => {
        sim.current.focus = true;
        setFocusWithin(true);
      }}
      onBlur={(e) => {
        if (e.currentTarget.contains(e.relatedTarget as Node | null)) return;
        sim.current.focus = false;
        setFocusWithin(false);
      }}
    >
      <div
        aria-hidden="true"
        className="bg-glow pointer-events-none absolute top-1/2 left-1/2 -z-10 size-[min(110vw,820px)] -translate-x-1/2 -translate-y-1/2 animate-breathe opacity-50 motion-reduce:hidden"
      />
      {current && (
        <p
          key={current.slug}
          aria-hidden="true"
          className={`${styles.backdropName} pointer-events-none absolute inset-x-0 top-1/2 -z-10 -translate-y-1/2 text-center font-display text-[clamp(4.5rem,18vw,14rem)] leading-none font-extrabold whitespace-nowrap text-fg/[0.05] select-none motion-reduce:hidden`}
        >
          {current.name}
        </p>
      )}

      <div
        ref={viewportRef}
        id={slidesId}
        aria-live={live}
        className={`${styles.viewport} relative h-[clamp(440px,56vw,560px)]`}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onLostPointerCapture={endDrag}
        onDragStart={(e) => e.preventDefault()}
      >
        {projects.map((p, i) => {
          const isActive = i === active;
          const initial = pose(wrap(i, n), 0, i, false);
          return (
            <div
              key={p.slug}
              ref={(el) => {
                slideRefs.current[i] = el;
              }}
              role="group"
              aria-roledescription="slide"
              aria-label={`${i + 1} of ${n}: ${p.name}`}
              aria-hidden={!reduced && !isActive ? true : undefined}
              className={styles.slide}
              style={{ transform: initial.transform, opacity: initial.opacity, zIndex: initial.zIndex }}
            >
              <button
                ref={(el) => {
                  cardRefs.current[i] = el;
                }}
                type="button"
                aria-haspopup="dialog"
                tabIndex={reduced || isActive ? 0 : -1}
                className="block h-full w-full rounded-card"
                onClick={() => onCardClick(i)}
              >
                <ProjectCardFace project={p} />
              </button>
            </div>
          );
        })}
      </div>

      <div className={`${styles.controls} relative flex items-center justify-center gap-3 px-6 pb-8 motion-reduce:hidden`}>
        <CircleButton label="Previous project" controls={slidesId} onClick={() => step(-1)}>
          <path d="M15 6l-6 6 6 6" />
        </CircleButton>
        <div className="flex items-center gap-2 px-2">
          {projects.map((p, i) => (
            <button
              key={p.slug}
              type="button"
              aria-label={`Show ${p.name}`}
              aria-current={i === active ? "true" : undefined}
              aria-controls={slidesId}
              onClick={() => goTo(i)}
              className="group grid h-6 place-items-center px-0.5"
            >
              <span
                className={`block h-1.5 rounded-full transition-all duration-300 ease-pdyn ${
                  i === active ? "w-6 bg-accent" : "w-1.5 bg-line-strong group-hover:bg-muted"
                }`}
              />
            </button>
          ))}
        </div>
        <CircleButton label="Next project" controls={slidesId} onClick={() => step(1)}>
          <path d="M9 6l6 6-6 6" />
        </CircleButton>
        <CircleButton
          label={paused ? "Start auto-rotation" : "Pause auto-rotation"}
          controls={slidesId}
          onClick={() => setPaused((v) => !v)}
          className={`${styles.pause} ml-2`}
        >
          {paused ? <path d="M8 5.5v13l10-6.5z" /> : <path d="M9 6v12M15 6v12" />}
        </CircleButton>
      </div>

      {/* Portaled to <body> so the page's stage styles (e.g. its giant h2)
          and scroll code never reach the panel. Only mounts after a click. */}
      {openIdx !== null &&
        projects[openIdx] &&
        createPortal(
          <ProjectPanel
            key={`panel-${projects[openIdx].slug}`}
            project={projects[openIdx]}
            getOrigin={getOrigin}
            reduced={reduced}
            onClosed={onPanelClosed}
          />,
          document.body,
        )}
    </section>
  );
}

function CircleButton({
  label,
  controls,
  onClick,
  className = "",
  children,
}: {
  label: string;
  controls: string;
  onClick: () => void;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <button
      type="button"
      aria-label={label}
      aria-controls={controls}
      onClick={onClick}
      className={`grid size-10 place-items-center rounded-full border border-line text-muted transition-colors hover:border-line-strong hover:text-fg ${className}`}
    >
      <svg
        viewBox="0 0 24 24"
        className="size-4"
        fill="none"
        stroke="currentColor"
        strokeWidth={1.75}
        strokeLinecap="round"
        strokeLinejoin="round"
        aria-hidden="true"
      >
        {children}
      </svg>
    </button>
  );
}
