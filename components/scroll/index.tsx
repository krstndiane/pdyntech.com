"use client";

import { useEffect } from "react";
import { watchSections } from "./navigation";
import { recognition, vision, wipe } from "./sections";
import { stage } from "./stage";
import { entrance, hero, range } from "./hero";

type Beat = (element: HTMLElement, viewport: number) => (progress: number) => void;
const beats: [string, Beat][] = [
  ["#top", hero],
  ["#recognition, [data-founder], #contact", wipe],
  ["#recognition", recognition],
  ["[data-vision]", vision],
  ["[data-pdyn-scroll-stage]", stage],
];

function useScrollBeats() {
  useEffect(() => {
    const header = document.querySelector<HTMLElement>("[data-nav]")!;
    const progress = header.querySelector<HTMLElement>("[data-progress]")!;
    const html = document.documentElement;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    const elements = beats.flatMap(([selector, setup]) =>
      Array.from(document.querySelectorAll<HTMLElement>(selector), el => ({ el, setup })));
    let updates: ((y: number) => void)[] = [];
    let frame = 0;
    let distance = 1;
    let disposed = false;
    const stopIntro = reduced.matches ? null : entrance();
    const desktop = matchMedia("(min-width: 1024px)");

    function render() {
      frame = 0;
      if (document.hidden) return;
      const y = scrollY;
      header.toggleAttribute("data-scrolled", y > 8);
      progress.style.transform = `scaleX(${range(y / distance)})`;
      for (const update of updates) update(y);
    }

    function request() {
      if (!frame && !document.hidden) frame = requestAnimationFrame(render);
    }

    function measure() {
      if (disposed || document.hidden) return;
      const vh = innerHeight;
      distance = Math.max(1, html.scrollHeight - vh);
      updates = reduced.matches ? [] : elements.map(({ el, setup }) => {
        const top = el.getBoundingClientRect().top + scrollY;
        const start = el.id === "top" ? 0 : top - vh;
        const end = top + el.offsetHeight;
        const update = setup(el, vh);
        let previous = -1;
        return (y: number) => {
          // A jump across the section still needs one final update at its boundary.
          const p = range(y, start, end);
          if (previous === p) return;
          previous = p;
          update(p);
        };
      });
      request();
    }

    function reset() {
      html.toggleAttribute("data-scroll-ready", !reduced.matches);
      document.querySelectorAll<HTMLElement>("[data-beat]").forEach(el => {
        el.style.removeProperty("transform");
        el.style.removeProperty("opacity");
        el.style.removeProperty("clip-path");
        el.style.removeProperty("--unlit");
      });
      measure();
    }

    const resize = new ResizeObserver(measure);
    resize.observe(document.body);
    for (const { el } of elements) resize.observe(el);
    reset();
    document.fonts.ready.then(measure);
    desktop.addEventListener("change", reset);
    reduced.addEventListener("change", reset);
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", measure);
    document.addEventListener("visibilitychange", measure);
    return () => {
      disposed = true;
      stopIntro?.();
      resize.disconnect();
      cancelAnimationFrame(frame);
      html.removeAttribute("data-scroll-ready");
      // The nav lives in the layout and outlives this page: hand it back
      // clean, or the logo stays hidden (hero dock) on the next page.
      header.removeAttribute("data-scrolled");
      progress.style.removeProperty("transform");
      header.querySelectorAll<HTMLElement>("[data-beat]").forEach(el => {
        el.style.removeProperty("transform");
        el.style.removeProperty("opacity");
      });
      desktop.removeEventListener("change", reset);
      reduced.removeEventListener("change", reset);
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", measure);
      document.removeEventListener("visibilitychange", measure);
    };
  }, []);
}

export function PageScroll() {
  useScrollBeats();
  useEffect(watchSections, []);
  return null;
}
