"use client";

// Runs once, synchronously, while the browser parses server HTML (before first
// paint). Inert on the client so client-side navigations don't re-run it and
// React doesn't warn about rendering <script>. Pattern from
// node_modules/next/dist/docs/app/guides/preventing-flash-before-hydration.md.
export function InlineScript({ html }: { html: string }) {
  return (
    <script
      type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
