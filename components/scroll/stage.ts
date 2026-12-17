import { range } from "./hero";

export function stage(el: HTMLElement, vh: number) {
  const title = el.querySelector<HTMLElement>("h2")!;
  const height = el.offsetHeight;
  const pin = el.firstElementChild!.clientHeight;
  // The temporary list on main has no stage controller. The real carousel
  // supplies its own controls and transforms, so leave it entirely alone.
  const cards = el.querySelectorAll<HTMLElement>("[data-showcase]:has(> ul) + div > article");
  const mobile = innerWidth < 640;

  return (p: number) => {
    const travel = p * (height + vh) - vh;
    const enter = range(travel, -vh * 0.75, 0);
    const s = range(travel, 0, height - pin);
    const exit = range(travel, height - pin, height);
    const drift = range(s, 0.15, 1);
    title.style.opacity = String(enter * (1 - 0.65 * range(s, 0, 0.15)) * (1 - exit));
    title.style.transform = `translateX(${-4*drift}vw) scale(${1.1 - 0.1*enter})`;

    const pos = s * (cards.length - 1);
    cards.forEach((card, i) => {
      const d = i - pos;
      const depth = Math.abs(d);
      const x = d * (mobile ? 108 : 118) * (1 + exit) + (1-enter) * 115;
      const y = Math.sin(pos * 2 + i) * 5 - exit * 65;
      const tilt = -5 + Math.sin(pos * 2) * 3;
      card.style.transform = `translate3d(${x}%,${y}%,${-depth*300}px) rotateY(${-d*32-6}deg) rotateZ(${tilt}deg) scale(${1-0.23*depth})`;
      card.style.opacity = String((1 - range(depth, 0.25, 1.7)) * (1-exit));
    });
  };
}
