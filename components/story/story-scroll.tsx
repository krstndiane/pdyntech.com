"use client";

import { useEffect } from "react";

// Drives the story page from native scroll (no library):
// - [data-story-fill]: the orange timeline line fills with progress, and
//   [data-story-tip], a downward arrowhead, rides its end.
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
    const tip = document.querySelector<SVGElement>("[data-story-tip]");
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
      const drifts = reduced ? [] : drifting.map((el) => {
        const r = el.getBoundingClientRect();
        // Stay inside the 10% the photo is enlarged by, whatever its size.
        return clamp((r.top + r.height / 2 - vh / 2) / vh, -1, 1) * r.height * 0.036;
      });
      // Writes
      if (tl && fill) {
        const p = clamp((vh * 0.55 - tl.top) / tl.height);
        fill.style.transform = `scaleY(${p.toFixed(4)})`;
        if (tip) {
          // The fill runs from 8px (top-2) to the bottom; the tip's point sits on its end.
          const y = 8 + p * (tl.height - 8) - 9;
          tip.style.transform = `translate(-50%, ${y.toFixed(1)}px)`;
          tip.style.opacity = p > 0.003 ? "1" : "0";
        }
      }
      chapters.forEach((c, i) => c.toggleAttribute("data-reached", tops[i] < vh * 0.55));
      drifting.forEach((el, i) => {
        el.style.transform = reduced ? "" : `translate3d(0, ${(-drifts[i]).toFixed(1)}px, 0)`;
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
