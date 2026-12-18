import { Card } from "@/components/card";
import { Container } from "@/components/container";
import { Eyebrow } from "@/components/eyebrow";
import { HeroBackground } from "@/components/hero-background";
import { ProjectStage } from "./project-stage";
import Image from "next/image";
import Link from "next/link";
import { ViewTransition } from "react";
import { Reveal } from "@/components/motion";
import { pages } from "@/content/site";
import { projects } from "@/content/projects";

export function Projects() {
  const copy = pages.projects;

  return (
    <section id="projects" aria-labelledby="projects-title" className="relative isolate scroll-mt-(--nav-h) py-10 lg:py-16">
      <HeroBackground />
      <Container wide className="relative py-10 lg:pt-8 lg:pb-14">
        <Eyebrow>{copy.eyebrow}</Eyebrow>
        <p className="mt-3 font-mono text-sm leading-relaxed text-muted md:text-base xl:text-xl">{copy.sub}</p>

      </Container>
      <ProjectStage />
      <Container wide>
        <div className="mt-5 grid gap-4 md:grid-cols-2 md:[&>*:last-child:nth-child(odd)]:col-span-2">
          {projects.map((project, index) => (
            <Reveal key={project.slug} delay={index * 80}>
              <Card featured={project.featured} className="group relative flex h-full flex-col p-5 lg:p-6">
                <div className="flex items-start gap-4">
                  <ViewTransition name={`project-logo-${project.slug}`} share="morph" default="none">
                    <Image src={project.logo} alt="" width={52} height={52} sizes="52px"
                      className={`size-13 shrink-0 rounded-mark object-contain ${project.featured ? "bg-fg p-1.5" : ""}`} />
                  </ViewTransition>
                  <div className="min-w-0 flex-1">
                    <p className="font-mono text-[11px] tracking-[0.16em] text-muted">{project.category}</p>
                    <h3 className="mt-1 font-display text-xl leading-tight font-bold sm:text-2xl">
                      {/* Stretched link: the whole card opens the project's page. */}
                      <Link href={`/projects/${project.slug}`} className="after:absolute after:inset-0 after:rounded-card focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-accent">
                        {project.name}
                      </Link>
                    </h3>
                  </div>
                  <span aria-hidden="true" className="grid size-9 shrink-0 place-items-center rounded-full border border-line text-muted transition-colors duration-300 group-hover:border-accent group-hover:bg-accent group-hover:text-on-accent">
                    →
                  </span>
                </div>
                <p className="mt-4 max-w-[48ch] text-base leading-relaxed text-fg/80">{project.summary}</p>
                <div className="mt-auto pt-5">
                  <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-line pt-4">
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="relative z-10 min-w-0 font-mono text-xs text-muted underline-offset-4 [overflow-wrap:anywhere] hover:text-accent hover:underline sm:text-sm"
                    >
                      {project.domain}
                    </a>
                    {project.badge ? (
                      <span className="rounded-full border border-accent/60 px-2.5 py-1 font-mono text-[10px] tracking-[0.1em] text-accent uppercase">
                        {project.badge}
                      </span>
                    ) : null}
                  </div>
                </div>
              </Card>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
