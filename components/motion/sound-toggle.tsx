"use client";

import { useEffect, useSyncExternalStore } from "react";
import { site } from "@/content/site";
import { listenForSounds, setSound, soundOn, subscribeSound } from "./sound";

/** Nav button that mutes the site. Also starts the page-wide sound listeners. */
export function SoundToggle({ className = "" }: { className?: string }) {
  const on = useSyncExternalStore(subscribeSound, soundOn, () => true);
  useEffect(listenForSounds, []);

  return (
    <button
      type="button"
      data-sound-toggle
      aria-label={site.sound.label}
      aria-pressed={on}
      title={on ? site.sound.on : site.sound.off}
      onClick={() => setSound(!on)}
      className={`grid size-11 shrink-0 cursor-pointer place-items-center rounded-full text-fg transition-colors hover:text-accent ${className}`}
    >
      <svg aria-hidden="true" viewBox="0 0 24 24" className="size-5" fill="none" stroke="currentColor" strokeWidth="2">
        <path d="M3 9.5v5h4l5 4v-13l-5 4z" strokeLinejoin="round" />
        {on ? <path d="M15.5 9a4.2 4.2 0 0 1 0 6M18.2 6.2a8.2 8.2 0 0 1 0 11.6" strokeLinecap="round" /> : <path d="m16 9.5 5 5m0-5-5 5" strokeLinecap="round" />}
      </svg>
    </button>
  );
}
