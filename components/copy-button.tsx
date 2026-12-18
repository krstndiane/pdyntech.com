"use client";

import { useState } from "react";

/** Small "Copy" chip; confirms with "Copied" for a moment. */
export function CopyButton({ value, label }: { value: string; label: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      aria-label={label}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(value);
          setCopied(true);
          window.setTimeout(() => setCopied(false), 1600);
        } catch {}
      }}
      className="rounded-input border border-line bg-bg px-2.5 py-1 font-mono text-[11px] tracking-[0.12em] text-muted uppercase transition-colors hover:border-line-strong hover:text-fg"
    >
      <span aria-live="polite">{copied ? "Copied" : "Copy"}</span>
    </button>
  );
}
