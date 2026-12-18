import Image from "next/image";
import type { Project } from "@/content/projects";
import { ProjectLogo } from "./project-logo";

// Card face for the 3D showcase: a browser window (domain in the address bar)
// showing the product's own landing page, over a solid strip with its logo,
// category, name and summary. Uses spans only so it can live inside a <button>.
//
// Landing-page captures (1440x900, approved by Dia) live in
// public/showcase/<slug>.jpg. A slug without a capture gets the plain face.
const SHOTS: ReadonlySet<string> = new Set(["sinag", "segue", "imy", "sailo", "bantay-ilog", "tulongai"]);

/** URL of the project's landing-page capture, if there is one. */
export function shotFor(slug: string): string | null {
  return SHOTS.has(slug) ? `/showcase/${slug}.jpg` : null;
}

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
  const shot = shotFor(project.slug);
  return (
    <span
      className={`relative flex h-full w-full flex-col overflow-hidden rounded-card border bg-surface text-left ${
        featured ? "border-transparent shadow-featured" : "border-line shadow-lift"
      }`}
    >
      <BrowserChrome domain={project.domain} />
      {/* The product's landing page, left clear. */}
      <span className="relative block min-h-0 flex-1">
        {shot ? (
          <span aria-hidden="true" className="absolute inset-0">
            <Image
              src={shot}
              alt=""
              fill
              sizes="(min-width: 640px) 560px, 76vw"
              draggable={false}
              className="object-cover object-left-top"
            />
            <span className="absolute inset-x-0 bottom-0 h-8 bg-linear-to-t from-surface to-transparent" />
          </span>
        ) : (
          featured && (
            <span
              aria-hidden="true"
              className="bg-glow pointer-events-none absolute -top-1/2 -right-1/4 size-[80%] opacity-30"
            />
          )
        )}
        {badge && (
          <span className="absolute top-3 right-3 rounded-full border border-accent/60 bg-void/85 px-2.5 py-1 font-mono text-[10px] tracking-[0.12em] text-accent uppercase">
            {badge}
          </span>
        )}
      </span>

      {/* Logo, category, name and summary on a solid strip below the page. */}
      <span className="relative block border-t border-line bg-surface px-4 py-3.5 sm:px-5 sm:py-4">
        <span className="flex items-center gap-3">
          <ProjectLogo project={project} size={40} />
          <span className="min-w-0">
            <span className="block font-mono text-[10px] tracking-eyebrow text-muted sm:text-[11px]">
              {project.category}
            </span>
            <span className="mt-1 block font-display text-xl leading-none font-bold sm:text-2xl">
              {project.name}
            </span>
          </span>
          {project.demo && (
            <span className="ml-auto flex shrink-0 items-center gap-1.5 rounded-full border border-line-strong px-2.5 py-1 font-mono text-[10px] tracking-[0.12em] text-muted uppercase">
              <svg viewBox="0 0 24 24" className="size-2.5" fill="currentColor" aria-hidden="true">
                <path d="M7 4.5v15l12.5-7.5z" />
              </svg>
              Demo
            </span>
          )}
        </span>
        <span className="mt-2.5 line-clamp-2 block text-xs leading-snug text-muted sm:text-sm">{project.summary}</span>
      </span>
    </span>
  );
}
