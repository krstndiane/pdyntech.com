import { site } from "@/content/site";

export function watchSections() {
  const sections = ["top", ...site.nav.map(item => item.id)].map(id => document.getElementById(id)!);
  const links = document.querySelectorAll<HTMLAnchorElement>("header nav a[data-section]");
  // Sections without their own nav item light up the one they belong to.
  const aliases = document.querySelectorAll<HTMLElement>("main [data-nav-section]");
  let observer: IntersectionObserver;

  function observe() {
    observer?.disconnect();
    const line = Math.round(innerHeight * 0.4);
    observer = new IntersectionObserver(entries => {
      const active = entries.find(entry => entry.isIntersecting);
      if (!active) return;
      const alias = (active.target as HTMLElement).dataset.navSection;
      const hash = "#" + (alias ?? active.target.id);
      for (const link of links) {
        if (link.hash === hash) link.setAttribute("aria-current", "location");
        else link.removeAttribute("aria-current");
      }
      if (!alias && location.hash !== hash && (hash !== "#top" || location.hash)) {
        history.replaceState(history.state, "", hash);
      }
    }, { rootMargin: `-${line}px 0px -${innerHeight - line - 1}px 0px` });
    sections.forEach(section => observer.observe(section));
    aliases.forEach(section => observer.observe(section));
  }

  function navigate(event: MouseEvent) {
    if (event.button || event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
    const anchor = event.target instanceof Element && event.target.closest("a");
    if (!anchor || anchor.origin !== location.origin || anchor.pathname !== "/" || !anchor.hash) return;
    const section = sections.find(el => el.id === anchor.hash.slice(1));
    if (!section) return;
    event.preventDefault();
    anchor.closest("dialog")?.close();
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    section.scrollIntoView({ behavior: reduced ? "instant" : "smooth" });
    section.querySelector<HTMLElement>("h1, h2")?.focus({ preventScroll: true });
  }

  observe();
  window.addEventListener("resize", observe);
  document.addEventListener("click", navigate, true);
  return () => {
    observer.disconnect();
    window.removeEventListener("resize", observe);
    document.removeEventListener("click", navigate, true);
  };
}
