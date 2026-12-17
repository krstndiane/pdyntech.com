import { Card } from "@/components/card";
import { Container } from "@/components/container";
import { Eyebrow } from "@/components/eyebrow";
import { HeroBackground } from "@/components/hero-background";
import { Headline } from "@/components/headline";
import { ProjectIcon } from "@/components/project-icon";
import { ProjectShowcase, Reveal } from "@/components/motion";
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
        <p className="mt-3 font-mono text-sm leading-relaxed text-muted md:text-base xl:text-xl">{copy.sub}</p>

        <section aria-label={copy.eyebrow} className="mt-5 grid gap-4 md:grid-cols-2">
          {projects.map((project, index) => (
            <Reveal key={project.slug} delay={index * 80}>
              <Card featured={project.featured} className="flex h-full gap-4 p-4 font-mono lg:gap-5 lg:p-5">
                <ProjectIcon name={project.icon} className="size-10 shrink-0 text-fg lg:size-14" />
                <div className="flex min-w-0 flex-1 flex-col">
                  <p className="text-xs tracking-[0.14em] text-fg lg:text-sm">{project.category}</p>
                  <h2 className="mt-1 text-2xl font-medium lg:text-3xl">{project.name}</h2>
                  <p className="mt-1 max-w-[44ch] text-sm leading-snug text-fg/85 lg:text-base">{project.summary}</p>
                  <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-2">
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-fg underline-offset-4 hover:text-accent hover:underline lg:text-base"
                    >
                      {project.domain}
                    </a>
                    {project.badge ? (
                      <span className="ml-auto rounded-input border border-line-strong px-2 py-1 text-xs leading-tight text-fg">
                        {project.badge}
                      </span>
                    ) : null}
                  </div>
                </div>
              </Card>
            </Reveal>
          ))}
        </section>

        <section aria-label="Project showcase" className="mt-16">
          <Reveal>
            <ProjectShowcase projects={projects} />
          </Reveal>
        </section>
      </Container>
    </main>
  );
}
