import type { Project } from "@/content/projects";
import { ProjectIcon } from "./project-icon";

// Card face for the 3D showcase: a dark "browser preview" of the product site.
// Uses spans only so it can live inside a <button>.
// TODO: swap the styled body for real screenshots of each *.pdyntech.com site
// once Dia provides them.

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
        {featured && (
          <span
            aria-hidden="true"
            className="bg-glow pointer-events-none absolute -top-1/2 -right-1/4 size-[80%] opacity-30"
          />
        )}
        <span className="relative flex items-start justify-between gap-3">
          <span className="grid size-10 place-items-center rounded-button border border-line bg-surface-2 text-fg sm:size-12">
            <ProjectIcon icon={project.icon} className="size-5 sm:size-6" />
          </span>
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
