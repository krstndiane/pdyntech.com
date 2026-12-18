import { range } from "./hero";

export function wipe(section: HTMLElement) {
  const accent = section.querySelector<HTMLElement>("[data-accent]")!;
  return (p: number) => {
    accent.style.clipPath = `inset(-0.15em ${100*(1-range(p, 0.15, 0.35))}% -0.2em 0)`;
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
