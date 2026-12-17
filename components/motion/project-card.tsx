import Image from "next/image";
import type { Project } from "@/content/projects";
import { ProjectLogo } from "./project-logo";

// Card face for the 3D showcase: a dark "browser preview" of the product site.
// Uses spans only so it can live inside a <button>.
//
// Website captures (1440x900) live in public/showcase/<slug>.jpg. A slug is
// listed here only once Dia has approved its capture; the rest render the
// styled face.
const SHOTS: ReadonlySet<string> = new Set<string>([]);

export function BrowserChrome({ domain }: { domain: string }) {
  return (
    <span className="flex items-center gap-1.5 border-b border-line px-4 py-2.5" aria-hidden="true">
      <span className="size-2 rounded-full bg-line-strong" />
      <span className="size-2 rounded-full bg-line-strong" />
      <span className="size-2 rounded-full bg-line-strong" />
      <span className="ml-3 min-w-0 truncate rounded-input bg-surface-2 px-2.5 py-0.5 font-mono text-[10px] text-subtle">
        {domain}
      </span>
    </span>
  );
}

export function ProjectCardFace({ project }: { project: Project }) {
  const { featured, badge } = project;
  return (
    <span
      className={`relative flex h-full w-full flex-col overflow-hidden rounded-card border bg-surface text-left ${
        featured ? "border-transparent shadow-featured" : "border-line shadow-lift"
      }`}
    >
      <BrowserChrome domain={project.domain} />
      <span className="relative flex min-h-0 flex-1 flex-col p-5 sm:p-7">
        {SHOTS.has(project.slug) && (
          <span aria-hidden="true" className="absolute inset-0">
            <Image
              src={`/showcase/${project.slug}.jpg`}
              alt=""
              fill
              sizes="(min-width: 640px) 560px, 76vw"
              draggable={false}
              className="object-cover object-top"
            />
            {/* Keeps the text legible over any screenshot. */}
            <span className="absolute inset-0 bg-linear-to-t from-void via-void/70 to-transparent" />
          </span>
        )}
        {featured && (
          <span
            aria-hidden="true"
            className="bg-glow pointer-events-none absolute -top-1/2 -right-1/4 size-[80%] opacity-30"
          />
        )}
        <span className="relative flex items-start justify-between gap-3">
          <ProjectLogo project={project} size={44} />
          {badge && (
            <span className="rounded-full border border-accent/60 px-2.5 py-1 font-mono text-[10px] tracking-[0.12em] text-accent uppercase">
              {badge}
            </span>
          )}
        </span>
        <span className="relative mt-auto block font-mono text-[11px] tracking-eyebrow text-muted">
          {project.category}
        </span>
        <span className="relative mt-2 block font-display text-2xl font-bold sm:text-4xl">
          {project.name}
        </span>
        <span className="relative mt-2 line-clamp-2 block text-sm text-muted sm:text-base">
          {project.summary}
        </span>
        <span className="relative mt-3 block font-mono text-xs text-subtle sm:mt-4">
          {project.domain}
        </span>
      </span>
    </span>
  );
}
