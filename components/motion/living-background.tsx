"use client";

import { useEffect, useRef } from "react";
import { createField } from "./flow-field";
import { createQuietMask } from "./quiet-mask";
import { setFlow } from "./sound";

// The site's moving background: one fixed canvas behind every page.
//
// - It drifts on its own, leans away from the pointer, speeds up while you
//   scroll, and rings outward from a click.
// - `data-living` goes on <html> once the first frame is up; CSS then fades the
//   static gradients out. Without WebGL (or JS) those gradients simply stay.
// - Reduced motion: a still frame, redrawn on scroll only to keep text readable.

/** Canvas pixels per CSS pixel. Starts sharp; slow devices step down. */
const SCALES = [0.8, 0.55, 0.38];
const DRIFT = 0.11;

export function LivingBackground() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const html = document.documentElement;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const mask = createQuietMask();
    let field = createField(canvas);
    let level = 0;
    let scale = SCALES[0];
    let slow = 0;
    let raf = 0;
    let last = 0;
    let count = 0;
    let time = 3;
    let energy = 0;
    /** Scrolling only: what the whoosh follows. */
    let rush = 0;
    let lastScroll = scrollY;
    let push = 0;
    let width = 0;
    let height = 0;
    const pointer = { x: 0, y: 0, tx: 0, ty: 0, seen: false };
    const ripple = { x: 0, y: 0, age: 9 };

    function draw(ease: number) {
      if (!field) return;
      field.mask(mask.step(ease));
      field.draw({
        time,
        scroll: (scrollY / Math.sqrt(width * height)) * 0.22,
        pointer: [pointer.x * scale, (height - pointer.y) * scale],
        push,
        ripple: [ripple.x * scale, (height - ripple.y) * scale, ripple.age],
      });
      html.setAttribute("data-living", "");
    }

    function frame(now: number) {
      raf = requestAnimationFrame(frame);
      const gap = now - last;
      const dt = Math.min(gap / 1000, 0.05);
      last = now;
      // About a second of missed frames: draw fewer pixels from now on.
      slow = Math.max(0, slow + (gap > 24 && gap < 200 ? 1 : -0.5));
      if (slow > 40 && level < SCALES.length - 1) {
        scale = SCALES[++level];
        slow = 0;
        resize();
      }
      const y = scrollY;
      const moved = Math.abs(y - lastScroll);
      lastScroll = y;
      energy = Math.min(1, energy * Math.exp(-dt * 2.6) + moved / 1400);
      rush = Math.min(1, rush * Math.exp(-dt * 3.5) + moved / 1400);
      setFlow(rush);
      time += dt * (DRIFT + energy * 0.3);
      const follow = 1 - Math.exp(-dt * 5);
      pointer.x += (pointer.tx - pointer.x) * follow;
      pointer.y += (pointer.ty - pointer.y) * follow;
      push += ((pointer.seen ? 0.55 : 0) - push) * follow;
      ripple.age += dt;
      if (count++ % (moved ? 2 : 12) === 0) mask.measure(width, height);
      draw(1 - Math.exp(-dt * 12));
    }

    function still() {
      raf = 0;
      mask.measure(width, height);
      draw(1);
    }

    function start() {
      cancelAnimationFrame(raf);
      raf = 0;
      if (!field || document.hidden) {
        setFlow(0);
        return;
      }
      last = performance.now();
      lastScroll = scrollY;
      if (reduced.matches) still();
      else raf = requestAnimationFrame(frame);
    }

    function resize() {
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = Math.max(1, Math.round(width * scale));
      canvas.height = Math.max(1, Math.round(height * scale));
      mask.resize(width, height);
      mask.measure(width, height);
      draw(1);
    }

    function onMove(e: PointerEvent) {
      if (e.pointerType !== "mouse") return;
      if (!pointer.seen) {
        pointer.x = e.clientX;
        pointer.y = e.clientY;
      } else {
        energy = Math.min(1, energy + Math.hypot(e.clientX - pointer.tx, e.clientY - pointer.ty) / 9000);
      }
      pointer.tx = e.clientX;
      pointer.ty = e.clientY;
      pointer.seen = true;
    }
    function onLeave() {
      pointer.seen = false;
    }
    function onClick(e: MouseEvent) {
      // Keyboard clicks have no position to ring out from.
      if (!e.detail) return;
      ripple.x = e.clientX;
      ripple.y = e.clientY;
      ripple.age = 0;
    }
    function onScroll() {
      if (reduced.matches && !raf) raf = requestAnimationFrame(still);
    }
    function onLost(e: Event) {
      e.preventDefault();
      field = null;
      html.removeAttribute("data-living");
      start();
    }
    function onRestored() {
      field = createField(canvas);
      start();
    }

    const size = new ResizeObserver(resize);
    size.observe(canvas);
    // Route changes and late content move the words without a scroll.
    const body = new ResizeObserver(onScroll);
    body.observe(document.body);
    resize();
    start();
    window.addEventListener("pointermove", onMove, { passive: true });
    html.addEventListener("pointerleave", onLeave);
    window.addEventListener("click", onClick, true);
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("visibilitychange", start);
    reduced.addEventListener("change", start);
    canvas.addEventListener("webglcontextlost", onLost);
    canvas.addEventListener("webglcontextrestored", onRestored);
    return () => {
      cancelAnimationFrame(raf);
      setFlow(0);
      size.disconnect();
      body.disconnect();
      html.removeAttribute("data-living");
      window.removeEventListener("pointermove", onMove);
      html.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("click", onClick, true);
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("visibilitychange", start);
      reduced.removeEventListener("change", start);
      canvas.removeEventListener("webglcontextlost", onLost);
      canvas.removeEventListener("webglcontextrestored", onRestored);
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" data-living-canvas className="pointer-events-none fixed inset-0 -z-10 h-lvh w-full" />;
}
