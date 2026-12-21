"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useId, useLayoutEffect, useRef, useState } from "react";
import type { Project } from "@/content/projects";
import { BrowserChrome, shotFor } from "./project-card";
import { ProjectLogo } from "./project-logo";
import styles from "./project-showcase.module.css";

// The active showcase card expanded into a full panel.
//
// Native <dialog> + showModal(): top layer, modal focus containment, Escape.
// The morph is a FLIP on a background "surface" layer (card rect → panel rect,
// Web Animations API, transform only); the content fades in after it. Closing
// plays it in reverse. Reduced motion: opens and closes instantly.

const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

function flip(from: DOMRect, to: DOMRect) {
  const sx = from.width / to.width;
  const sy = from.height / to.height;
  return `translate(${from.left - to.left}px, ${from.top - to.top}px) scale(${sx}, ${sy})`;
}

export type ProjectPanelProps = {
  project: Project;
  /** The card the panel grows from and shrinks back into. */
  getOrigin: () => HTMLElement | null;
  reduced: boolean;
  /** Called after the close animation; the parent unmounts the panel and restores focus. */
  onClosed: () => void;
};

export function ProjectPanel({ project, getOrigin, reduced, onClosed }: ProjectPanelProps) {
  const titleId = useId();
  const dialogRef = useRef<HTMLDialogElement>(null);
  const surfaceRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const closing = useRef(false);

  // Open before paint so there's no frame of the panel at its final size.
  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    const surface = surfaceRef.current;
    const content = contentRef.current;
    if (!dialog || !surface || !content) return;
    if (!dialog.open) dialog.showModal();
    const origin = getOrigin()?.getBoundingClientRect();
    if (reduced || !origin || !surface.animate) return;

    const to = surface.getBoundingClientRect();
    const grow = surface.animate([{ transform: flip(origin, to) }, { transform: "none" }], {
      duration: 460,
      easing: EASE,
    });
    const reveal = content.animate(
      [
        { opacity: 0, transform: "translate3d(0, 10px, 0)" },
        { opacity: 1, transform: "none" },
      ],
      { duration: 280, delay: 220, easing: EASE, fill: "backwards" },
    );
    return () => {
      grow.cancel();
      reveal.cancel();
    };
    // Mount-only: the panel is remounted for each project.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const close = useCallback(() => {
    const dialog = dialogRef.current;
    const surface = surfaceRef.current;
    const content = contentRef.current;
    if (closing.current || !dialog) return;
    closing.current = true;

    const done = () => {
      if (dialog.open) dialog.close();
      onClosed();
    };
    const origin = getOrigin()?.getBoundingClientRect();
    if (reduced || !origin || !surface || !content || !surface.animate) return done();

    dialog.dataset.closing = "true";
    content.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 140, fill: "forwards" });
    const shrink = surface.animate(
      [{ transform: "none" }, { transform: flip(origin, surface.getBoundingClientRect()) }],
      { duration: 340, easing: EASE, fill: "forwards" },
    );
    shrink.onfinish = done;
    shrink.oncancel = done;
  }, [getOrigin, onClosed, reduced]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      className={`${styles.panel} fixed inset-0 m-0 h-full max-h-none w-full max-w-none place-items-center overflow-y-auto border-0 bg-transparent p-4 text-fg open:grid sm:p-8`}
      onCancel={(e) => {
        e.preventDefault(); // Escape: animate out instead of snapping shut
        close();
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) close(); // click outside the panel
      }}
    >
      <div className="relative w-full max-w-3xl">
        <div
          ref={surfaceRef}
          aria-hidden="true"
          className={`absolute inset-0 origin-top-left rounded-panel border bg-surface ${
            project.featured ? "border-transparent shadow-featured" : "border-line shadow-lift"
          }`}
        />
        <div ref={contentRef} className="relative overflow-hidden rounded-panel">
          <BrowserChrome domain={project.domain} />
          <button
            type="button"
            aria-label="Close"
            onClick={close}
            className="absolute top-1.5 right-2 grid size-9 place-items-center rounded-full text-muted transition-colors hover:bg-surface-2 hover:text-fg"
          >
            <svg viewBox="0 0 24 24" className="size-4" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" />
            </svg>
          </button>

          <PanelMedia project={project} />

          <div className="relative p-6 sm:p-10">
            {project.featured && (
              <div aria-hidden="true" className="bg-glow pointer-events-none absolute -top-1/3 -right-1/4 size-[70%] opacity-25" />
            )}
            <ProjectLogo project={project} size={56} className="relative" />
            <p className="relative mt-8 font-mono text-xs tracking-eyebrow text-muted">{project.category}</p>
            <h2 id={titleId} className="relative mt-3 font-display text-4xl font-bold sm:text-6xl">
              {project.name}
            </h2>
            <p className="relative mt-4 max-w-xl text-lg text-muted">{project.summary}</p>

            {project.award && (
              <dl className="relative mt-8 rounded-card border border-line px-4 py-3 font-mono text-xs tracking-[0.12em] uppercase">
                <dt className="sr-only">Recognition</dt>
                <dd className="text-fg">
                  {[project.award.placement, project.award.event].filter(Boolean).join(" · ")}
                </dd>
                {project.award.detail && <dd className="mt-1 text-muted">{project.award.detail}</dd>}
              </dl>
            )}

            <div className="relative mt-8 flex flex-wrap gap-3">
              {project.comingSoon ? (
                <span className="inline-flex items-center rounded-button border border-line px-5 py-3 font-medium text-muted">Coming soon</span>
              ) : (
                <a
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-button bg-accent px-5 py-3 font-medium text-on-accent transition-colors hover:bg-accent-hover"
                >
                  Visit {project.domain} <span aria-hidden="true">↗</span>
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              )}
              {project.demo && (
                <a
                  href={project.demo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-button border border-fg/80 px-5 py-3 font-medium text-fg transition-colors hover:bg-fg/10"
                >
                  Watch demo <span aria-hidden="true">↗</span>
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              )}
            </div>
            <Link
              href={`/projects/${project.slug}`}
              className="relative mt-6 inline-flex items-center gap-2 font-mono text-sm text-muted underline-offset-4 transition-colors hover:text-fg hover:underline"
            >
              Read more about {project.name} <span aria-hidden="true">→</span>
            </Link>
          </div>
        </div>
      </div>
    </dialog>
  );
}

/**
 * Top of the panel: the product's landing page. With a demo, a play button
 * over it swaps in the video player (loaded only on click, so opening the
 * panel stays light).
 */
function PanelMedia({ project }: { project: Project }) {
  const shot = shotFor(project.slug);
  const demo = project.demo;
  const [playing, setPlaying] = useState(false);
  const frameRef = useRef<HTMLIFrameElement>(null);

  if (playing && demo && demo.embed.endsWith(".mp4")) {
    return (
      <div className="relative aspect-video w-full border-b border-line bg-void">
        <video
          ref={(el) => el?.focus()}
          src={demo.embed}
          aria-label={`${project.name} demo video`}
          controls
          autoPlay
          playsInline
          className="absolute inset-0 size-full object-contain"
        />
      </div>
    );
  }

  if (playing && demo) {
    const src = demo.embed.includes("youtube") ? `${demo.embed}?autoplay=1&rel=0` : demo.embed;
    return (
      <div className="relative aspect-video w-full border-b border-line bg-void">
        <iframe
          ref={frameRef}
          src={src}
          title={`${project.name} demo video`}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          onLoad={() => frameRef.current?.focus()}
          className="absolute inset-0 size-full"
        />
      </div>
    );
  }

  if (!shot && !demo) return null;

  return (
    <div className="relative aspect-[16/7] max-h-[34svh] w-full border-b border-line bg-void">
      {shot && (
        <Image
          src={shot}
          alt=""
          fill
          sizes="(min-width: 800px) 768px, 100vw"
          className="object-cover object-left-top"
        />
      )}
      {demo && (
        <button
          type="button"
          onClick={() => setPlaying(true)}
          className="group absolute inset-0 grid place-items-center bg-void/40 transition-colors hover:bg-void/20"
        >
          <span className="flex items-center gap-2.5 rounded-full bg-accent px-5 py-3 font-medium text-on-accent shadow-lift transition-colors group-hover:bg-accent-hover">
            <svg viewBox="0 0 24 24" className="size-4" fill="currentColor" aria-hidden="true">
              <path d="M7 4.5v15l12.5-7.5z" />
            </svg>
            Watch the {project.name} demo
          </span>
        </button>
      )}
    </div>
  );
}
