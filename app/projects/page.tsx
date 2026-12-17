import { ProjectShowcase } from "@/components/motion";
import { projects } from "@/content/projects";
import { pageMetadata } from "@/lib/server/seo";

export const metadata = pageMetadata({ title: "Projects", path: "/projects" });

// Placeholder — replaced by feat/pages (Codex).
export default function ProjectsPage() {
  return (
    <main className="mx-auto w-full max-w-6xl flex-1 px-6 py-24">
      <p className="font-mono text-xs tracking-[0.2em] text-muted">
        <span className="text-accent">—</span> PROJECTS
      </p>
      <h1 className="mt-4 font-display text-4xl font-bold md:text-6xl">Projects</h1>
      <section className="mt-16">
        <ProjectShowcase projects={projects} />
      </section>
    </main>
  );
}
