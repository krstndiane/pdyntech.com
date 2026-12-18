"use client";

import { useEffect, useRef, useState } from "react";

// "Padayon" with P, D, Y, N in orange. Once it scrolls into view the vowels
// fold away and leave PDYN; hovering (or tapping) unfolds it again. Without
// JS it stays "Padayon" with the four letters highlighted, which still reads.
export function NameFold({ word, keep }: { word: string; keep: readonly number[] }) {
  const ref = useRef<HTMLButtonElement>(null);
  const [folded, setFolded] = useState(false);
  const [held, setHeld] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let timer = 0;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        timer = window.setTimeout(() => setFolded(true), 700);
        io.disconnect();
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      window.clearTimeout(timer);
    };
  }, []);

  const showWord = !folded || held;
  return (
    <button
      ref={ref}
      type="button"
      aria-label={`${word}, shortened to ${keep.map((i) => word[i].toUpperCase()).join("")}`}
      aria-pressed={held}
      onClick={() => setHeld((h) => !h)}
      onPointerEnter={(e) => e.pointerType === "mouse" && setHeld(true)}
      onPointerLeave={(e) => e.pointerType === "mouse" && setHeld(false)}
      className="block cursor-pointer text-left font-display text-[clamp(3rem,7vw,5.5rem)] leading-none font-extrabold tracking-[-0.02em]"
    >
      <span aria-hidden="true" className="inline-flex">
        {Array.from(word).map((ch, i) =>
          keep.includes(i) ? (
            <span key={i} className="text-accent">{ch.toUpperCase()}</span>
          ) : (
            <span
              key={i}
              className={`inline-block overflow-hidden text-fg/35 transition-[max-width,opacity] duration-700 ease-pdyn motion-reduce:transition-none ${
                showWord ? "max-w-[1em] opacity-100" : "max-w-0 opacity-0"
              }`}
            >
              {ch}
            </span>
          ),
        )}
      </span>
    </button>
  );
}
