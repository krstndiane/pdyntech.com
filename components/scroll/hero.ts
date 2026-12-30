export const range = (value: number, start = 0, end = 1) =>
  Math.max(0, Math.min(1, (value - start) / (end - start)));

export function entrance() {
  const html = document.documentElement;
  const observer = new MutationObserver(start);
  function start() {
    if (html.dataset.pdynIntro !== "done") return;
    observer.disconnect();
    if (scrollY > 8 || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const easing = getComputedStyle(html).getPropertyValue("--pdyn-ease-out").trim();
    document.querySelectorAll<HTMLElement>("[data-rise]").forEach((el, index) => {
      // Inline text only needs its own transform box while rising.
      if (el.tagName === "SPAN") el.style.display = "inline-block";
      const animation = el.animate([{ opacity: 0, transform: "translateY(24px)" }, { opacity: 1, transform: "none" }],
        { duration: 600, easing, delay: index * 80, fill: "backwards" });
      animation.onfinish = () => el.style.removeProperty("display");
    });
  }
  observer.observe(html, { attributes: true, attributeFilter: ["data-pdyn-intro"] });
  start();
  return () => observer.disconnect();
}

export function hero(section: HTMLElement) {
  const find = (selector: string) => section.querySelector<HTMLElement>(selector)!;
  const mark = find("[data-pdyn-hero-mark]");
  const lockup = find("[data-lockup]");
  const wordmark = find("[data-lockup] > [data-wordmark]");
  const text = find("[data-copy]");
  const bloom = find("[data-bloom]");
  const arrow = find("[data-chevron]");
  const nav = document.querySelector<HTMLElement>("[data-nav-logo]")!;
  const desktop = matchMedia("(min-width: 1024px)").matches;
  const from = find("[data-tile]").getBoundingClientRect();
  const to = nav.querySelector("img")!.getBoundingClientRect();
  const dy = to.top - from.top - scrollY + section.offsetHeight * 0.8;

  return (p: number) => {
    text.style.opacity = String(1 - range(p, 0.2, 0.7));
    arrow.style.opacity = String(1 - range(p, 0, 0.3));
    bloom.style.transform = `translate(${-10*p}vw, ${10*p}vw) scale(${1 + 0.15*p})`;
    if (desktop) {
      const d = range(p, 0, 0.8);
      mark.style.transform = `translate(${(to.left-from.left)*d}px, ${dy*d}px) scale(${1+(to.width/from.width-1)*d})`;
      mark.style.opacity = d === 1 ? "0" : "1";
      nav.style.opacity = d === 1 ? "1" : "0";
      wordmark.style.opacity = String(1 - range(p, 0, 0.4));
    } else {
      lockup.style.transform = `scale(${1 - 0.08*p})`;
      lockup.style.opacity = String(1 - p);
    }
  };
}
