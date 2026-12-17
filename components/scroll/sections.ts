import { range } from "./hero";

export function wipe(section: HTMLElement) {
  const accent = section.querySelector<HTMLElement>("[data-accent]")!;
  return (p: number) => {
    accent.style.clipPath = `inset(-0.15em ${100*(1-range(p, 0.15, 0.35))}% -0.2em 0)`;
  };
}

export function recognition(section: HTMLElement) {
  const boat = section.querySelector<HTMLElement>("[data-boat]")!;
  const stats = Array.from(section.querySelectorAll<HTMLElement>("[data-count]"), el => ({
    el, target: Number(el.dataset.count), previous: -1,
  }));
  const plus = section.querySelector<HTMLElement>("[data-plus]");
  return (p: number) => {
    boat.style.transform = `translateY(${12-24*p}vh) rotate(${Math.sin(p*Math.PI*2)*2}deg)`;
    const progress = range(p, 0.2, 0.4);
    for (const stat of stats) {
      const value = Math.floor(stat.target * progress);
      if (value !== stat.previous) stat.el.style.setProperty("--value", String(value));
      stat.previous = value;
    }
    if (plus) plus.style.opacity = progress === 1 ? "1" : "0";
  };
}

export function stripe(el: HTMLElement) {
  const bar = el.firstElementChild as HTMLElement;
  return (p: number) => {
    bar.style.transform = `translateX(${-30*(1-p)}%)`;
  };
}

export function vision(section: HTMLElement) {
  const words = section.querySelectorAll<HTMLElement>("[data-word]");
  let last = -1;
  return (p: number) => {
    const lit = Math.floor(range(p, 0.25, 0.6) * words.length);
    if (last === lit) return;
    words.forEach((word, i) => {
      word.style.opacity = i < lit ? "1" : "0.25";
      word.style.setProperty("--unlit", i < lit ? "" : "var(--pdyn-fg)");
    });
    last = lit;
  };
}
