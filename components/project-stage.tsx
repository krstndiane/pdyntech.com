import Image from "next/image";
import { projects } from "@/content/projects";
import { pages } from "@/content/site";
import { ProjectShowcase } from "./motion";
import styles from "./scroll/stage.module.css";

export function ProjectStage() {
  const { lead, accent } = pages.projects.headline;
  return (
    <div data-pdyn-scroll-stage className={`relative ${styles.stage}`}>
      <div className={styles.pin}>
        <h2 id="projects-title" tabIndex={-1} data-beat
          className="relative z-0 text-center font-display leading-none font-extrabold tracking-[-0.045em]">
          {lead} <span data-accent className="block text-accent">{accent}</span>
        </h2>
        <div data-showcase className={`relative z-10 ${styles.showcase}`}>
          <ProjectShowcase projects={projects} />
        </div>
        <div className={styles.fallback} aria-hidden="true">
          {projects.map(project => (
            <article key={project.slug} data-beat
              className={`shrink-0 overflow-hidden rounded-card border bg-surface ${project.featured ? "border-transparent shadow-featured" : "border-line"}`}>
              <div className="flex items-center gap-1.5 border-b border-line px-4 py-3">
                <span className="size-2 rounded-full bg-line-strong" />
                <span className="size-2 rounded-full bg-line-strong" />
                <span className="size-2 rounded-full bg-line-strong" />
                <span className="ml-3 font-mono text-xs text-muted">{project.domain}</span>
              </div>
              <div className="p-5 sm:p-8">
                <Image src={project.logo} alt="" width={88} height={88} sizes="(min-width:640px) 88px, 64px"
                  className={`mb-6 size-16 rounded-mark object-contain sm:size-22 ${project.featured ? "bg-fg p-2" : ""}`} />
                <p className="font-mono text-xs tracking-widest text-muted">{project.category}</p>
                <p className="mt-1 font-display text-2xl font-bold sm:text-4xl">{project.name}</p>
                <p className="mt-3 text-sm text-muted sm:text-base">{project.summary}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
