"use client";

import Link from "next/link";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { site } from "@/content/site";
import { Button } from "./button";
import { SoundToggle } from "./motion";

export function SiteNavLinks() {
  return (
    <div className="flex items-center md:gap-3">
      <nav aria-label="Primary" className="hidden items-center gap-6 md:flex lg:gap-9">
        {site.nav.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            data-section
            className="text-sm transition-colors hover:text-accent aria-[current=location]:text-accent lg:text-base"
          >
            {item.label}
          </Link>
        ))}
        <Button href={site.cta.href} pill>{site.cta.label}</Button>
      </nav>
      <SoundToggle className="md:-mr-3" />
      <MobileMenu />
      <noscript>
        <nav className="fixed inset-x-0 top-16 flex justify-around bg-bg py-2 text-sm md:hidden">
          {site.nav.map(item => <a key={item.id} href={item.href}>{item.label}</a>)}
        </nav>
      </noscript>
    </div>
  );
}

function MobileMenu() {
  const panel = useRef<HTMLDialogElement>(null);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const desktop = window.matchMedia("(min-width: 48rem)");
    const close = () => panel.current?.close();
    desktop.addEventListener("change", close);
    return () => desktop.removeEventListener("change", close);
  }, [open]);

  // Keep Tab inside the dialog, including at the browser chrome boundary.
  function cycleFocus(event: KeyboardEvent<HTMLDialogElement>) {
    if (event.key !== "Tab") return;
    const items = event.currentTarget.querySelectorAll<HTMLElement>("button, a[href]");
    const first = items[0];
    const last = items[items.length - 1];
    if (event.target === (event.shiftKey ? first : last)) {
      event.preventDefault();
      (event.shiftKey ? last : first).focus();
    }
  }

  function closeMenu() {
    panel.current?.close();
  }

  return (
    <>
      <button
        type="button"
        aria-label="Open navigation menu"
        aria-expanded={open}
        aria-controls="mobile-navigation"
        onClick={() => {
          panel.current?.showModal();
          setOpen(true);
        }}
        className="-mr-2 grid size-11 place-items-center md:hidden noscript:hidden"
      >
        <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6" stroke="currentColor" strokeWidth="2">
          <path d="M1 5h22M1 12h22M1 19h22" />
        </svg>
      </button>
      <dialog
        ref={panel}
        id="mobile-navigation"
        aria-label="Navigation menu"
        onClose={() => setOpen(false)}
        onKeyDown={cycleFocus}
        className="fixed inset-0 h-dvh max-h-none w-full max-w-none overflow-y-auto overscroll-contain bg-bg/95 px-6 pb-8 text-fg backdrop-blur backdrop:bg-transparent"
      >
        <div className="flex h-16 items-center justify-between border-b border-line">
          <p className="font-mono text-xs tracking-eyebrow">MENU</p>
          <button type="button" onClick={closeMenu} aria-label="Close navigation menu" className="-mr-2 grid size-11 place-items-center">
            <svg aria-hidden="true" viewBox="0 0 24 24" className="size-6" stroke="currentColor" strokeWidth="2">
              <path d="M4 4l16 16M4 20 20 4" />
            </svg>
          </button>
        </div>
        <nav aria-label="Mobile primary" className="flex flex-col">
          {site.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={closeMenu}
              data-section
              className="border-b border-line py-5 font-display text-2xl font-bold aria-[current=location]:text-accent"
            >
              {item.label}
            </Link>
          ))}
          <Button href={site.cta.href} onClick={closeMenu} className="mt-8">
            {site.cta.label}
          </Button>
          <a href={site.facebook} onClick={closeMenu} target="_blank" rel="noopener noreferrer" className="mt-7 text-center text-sm">
            {site.facebookLabel} <span aria-hidden="true">↗</span>
          </a>
        </nav>
      </dialog>
    </>
  );
}
