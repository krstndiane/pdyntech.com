"use client";

import { useEffect } from "react";

// Drives the story page from native scroll (no library):
// - [data-story-fill]: the orange timeline line fills with progress.
// - [data-chapter]: gets data-reached once its top passes the middle of the
//   screen, so its marker lights up and stays lit.
// - [data-parallax]: photos drift slightly against the scroll.
// - [data-story-hero]: the hero eases up and fades as you leave it.
// Each frame reads geometry first, then writes only transform/opacity.
// Reduced motion keeps the timeline progress and markers, drops the drift.

const clamp = (v: number, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, v));

export function StoryScroll() {
  useEffect(() => {
    const timeline = document.querySelector<HTMLElement>("[data-story-timeline]");
    const fill = document.querySelector<HTMLElement>("[data-story-fill]");
    const hero = document.querySelector<HTMLElement>("[data-story-hero]");
    const heroInner = hero?.querySelector<HTMLElement>("[data-story-hero-inner]");
    const chapters = Array.from(document.querySelectorAll<HTMLElement>("[data-chapter]"));
    const drifting = Array.from(document.querySelectorAll<HTMLElement>("[data-parallax]"));
    const reducedMq = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;

    const render = () => {
      frame = 0;
      const vh = innerHeight || 1;
      const reduced = reducedMq.matches;
      // Reads
      const tl = timeline?.getBoundingClientRect();
      const heroRect = hero?.getBoundingClientRect();
      const tops = chapters.map((c) => c.getBoundingClientRect().top);
      const centres = reduced ? [] : drifting.map((el) => {
        const r = el.getBoundingClientRect();
        return (r.top + r.height / 2 - vh / 2) / vh;
      });
      // Writes
      if (tl && fill) fill.style.transform = `scaleY(${clamp((vh * 0.55 - tl.top) / tl.height).toFixed(4)})`;
      chapters.forEach((c, i) => c.toggleAttribute("data-reached", tops[i] < vh * 0.55));
      drifting.forEach((el, i) => {
        el.style.transform = reduced ? "" : `translate3d(0, ${(-centres[i] * 48).toFixed(1)}px, 0)`;
      });
      if (heroRect && heroInner) {
        const p = reduced ? 0 : clamp(-heroRect.top / Math.max(heroRect.height, 1));
        heroInner.style.opacity = String(1 - p * 0.85);
        heroInner.style.transform = p ? `translate3d(0, ${(-p * 60).toFixed(1)}px, 0)` : "";
      }
    };
    const request = () => {
      if (!frame) frame = requestAnimationFrame(render);
    };

    render();
    addEventListener("scroll", request, { passive: true });
    addEventListener("resize", request);
    reducedMq.addEventListener("change", request);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("scroll", request);
      removeEventListener("resize", request);
      reducedMq.removeEventListener("change", request);
    };
  }, []);

  return null;
}
