import type { Project } from "@/content/projects";

// STUB — owned by feat/motion (Claude). Keep the export name and props stable.
// Mounted on /projects below the 2x2 grid by feat/pages: <ProjectShowcase projects={projects} />
// Real version: 3D carousel of tilted perspective cards, one expandable panel.

export type ProjectShowcaseProps = { projects: Project[] };

export function ProjectShowcase({ projects }: ProjectShowcaseProps) {
  return (
    <ul className="grid gap-4 sm:grid-cols-2">
      {projects.map((p) => (
        <li key={p.slug} className="rounded-card border border-line bg-surface p-6">
          <p className="font-mono text-xs tracking-[0.2em] text-muted">{p.category}</p>
          <p className="mt-2 font-display text-xl font-bold">{p.name}</p>
          <p className="mt-2 text-sm text-muted">{p.summary}</p>
        </li>
      ))}
    </ul>
  );
}
