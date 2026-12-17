"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";
import { Button } from "./button";

const focusableSelector = 'a[href], button:not([disabled])';

export function SiteNavLinks() {
  const pathname = usePathname();
  const [openForPath, setOpenForPath] = useState<string | null>(null);
  const open = openForPath === pathname;
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;

    const oldOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panelRef.current?.querySelector<HTMLElement>("button, a[href]")?.focus();

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpenForPath(null);
        toggleRef.current?.focus();
        return;
      }
      if (event.key !== "Tab" || !panelRef.current) return;

      const items = [...panelRef.current.querySelectorAll<HTMLElement>(focusableSelector)];
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = oldOverflow;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <>
      <nav aria-label="Primary" className="hidden items-center gap-8 md:flex">
        {site.nav.map((item) => {
          const active = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? "page" : undefined}
              className={`font-sans text-sm transition-colors hover:text-accent ${active ? "text-accent" : "text-fg"}`}
            >
              {item.label}
            </Link>
          );
        })}
        <Button href={site.cta.href} className="min-h-10 rounded-full px-5 py-2 text-sm">
          {site.cta.label}
        </Button>
      </nav>

      <button
        ref={toggleRef}
        type="button"
        aria-label={open ? "Close navigation menu" : "Open navigation menu"}
        aria-expanded={open}
        aria-controls="mobile-navigation"
        onClick={() => setOpenForPath(open ? null : pathname)}
        className="flex h-11 w-11 items-center justify-center rounded-input text-fg focus-visible:outline-accent md:hidden"
      >
        <span className="sr-only">Menu</span>
        <span aria-hidden className="relative block h-5 w-6">
          <span className={`absolute left-0 top-1 block h-0.5 w-6 bg-current transition-transform ${open ? "translate-y-2 rotate-45" : ""}`} />
          <span className={`absolute left-0 top-3 block h-0.5 w-6 bg-current transition-opacity ${open ? "opacity-0" : ""}`} />
          <span className={`absolute left-0 top-5 block h-0.5 w-6 bg-current transition-transform ${open ? "-translate-y-2 -rotate-45" : ""}`} />
        </span>
      </button>

      <div
        ref={panelRef}
        id="mobile-navigation"
        hidden={!open}
        className="fixed inset-x-0 bottom-0 top-[4.5rem] z-50 overflow-y-auto bg-bg px-6 py-8 md:hidden"
      >
        <div className="mx-auto flex min-h-full w-full max-w-6xl flex-col">
          <div className="mb-8 flex items-center justify-between border-b border-line pb-4">
            <p className="font-mono text-xs tracking-eyebrow text-muted">MENU</p>
            <button
              type="button"
              onClick={() => setOpenForPath(null)}
              aria-label="Close navigation menu"
              className="rounded-input px-3 py-2 font-mono text-xs text-muted hover:text-fg"
            >
              Close
            </button>
          </div>
          <nav aria-label="Mobile primary" className="flex flex-col">
            {site.nav.map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`border-b border-line py-5 font-display text-2xl font-bold ${active ? "text-accent" : "text-fg"}`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <Button href={site.cta.href} onClick={() => setOpenForPath(null)} className="mt-8 w-full">
            {site.cta.label}
          </Button>
        </div>
      </div>
    </>
  );
}
