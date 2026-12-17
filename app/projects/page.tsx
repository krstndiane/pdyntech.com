import { ProjectShowcase } from "@/components/motion";
import { Card } from "@/components/card";
import { Container } from "@/components/container";
import { Eyebrow } from "@/components/eyebrow";
import { HeroBackground } from "@/components/hero-background";
import { Headline } from "@/components/headline";
import { ProjectIcon } from "@/components/project-icon";
import { Reveal } from "@/components/motion";
import { pages } from "@/content/site";
import { projects } from "@/content/projects";
import { pageMetadata } from "@/lib/server/seo";

export const metadata = pageMetadata({ title: "Projects", path: "/projects" });

export default function ProjectsPage() {
  const copy = pages.projects;

  return (
    <main className="relative isolate flex-1">
      <HeroBackground />
      <Container wide className="relative py-10 lg:pt-8 lg:pb-14">
        <Eyebrow>{copy.eyebrow}</Eyebrow>
        <Headline {...copy.headline} size="projects" />
        <p className="mt-5 max-w-3xl font-mono text-sm leading-relaxed text-muted md:text-base">{copy.sub}</p>

        <section aria-label="PDYN projects" className="mt-12 grid gap-5 md:grid-cols-2">
          {projects.map((project, index) => (
            <Reveal key={project.slug} delay={index * 80}>
              <Card featured={project.featured} className="flex h-full min-h-56 gap-5 p-5 md:p-6">
                <ProjectIcon name={project.icon} className="mt-1 h-12 w-12 shrink-0 text-fg md:h-14 md:w-14" />
                <div className="flex min-w-0 flex-1 flex-col">
                  <p className="font-mono text-xs tracking-[0.16em] text-muted">{project.category}</p>
                  <h2 className="mt-2 font-display text-2xl font-bold tracking-[-0.04em]">{project.name}</h2>
                  <p className="mt-2 max-w-lg text-sm leading-relaxed text-muted md:text-base">{project.summary}</p>
                  <div className="mt-auto flex flex-wrap items-end justify-between gap-3 pt-5">
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-mono text-sm text-fg underline decoration-line-strong underline-offset-4 transition-colors hover:text-accent"
                    >
                      {project.domain} <span aria-hidden>↗</span>
                    </a>
                    {project.badge ? (
                      <span className="rounded-input border border-line-strong px-3 py-1.5 font-mono text-[0.65rem] leading-tight text-muted">
                        {project.badge}
                      </span>
                    ) : null}
                  </div>
                </div>
              </Card>
            </Reveal>
          ))}
        </section>

        <section aria-label="Project showcase" className="mt-20">
          <Reveal>
            <ProjectShowcase projects={projects} />
          </Reveal>
        </section>
      </Container>
    </main>
  );
}
