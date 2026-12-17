"use client";

import { useEffect } from "react";
import { watchSections } from "./navigation";

export function PageScroll() {
  useEffect(() => {
    const stopSpy = watchSections();
    const header = document.querySelector<HTMLElement>("[data-nav]")!;
    const progress = header.querySelector<HTMLElement>("[data-progress]")!;
    let distance = 1;
    let frame = 0;

    function render() {
      frame = 0;
      if (document.hidden) return;
      header.toggleAttribute("data-scrolled", scrollY > 8);
      progress.style.transform = `scaleX(${Math.max(0, Math.min(1, scrollY / distance))})`;
    }
    function request() {
      if (!frame && !document.hidden) frame = requestAnimationFrame(render);
    }
    function measure() {
      distance = Math.max(1, document.documentElement.scrollHeight - innerHeight);
      request();
    }

    const resize = new ResizeObserver(measure);
    resize.observe(document.body);
    measure();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", measure);
    document.addEventListener("visibilitychange", measure);
    return () => {
      stopSpy();
      resize.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", measure);
      document.removeEventListener("visibilitychange", measure);
    };
  }, []);
  return null;
}
