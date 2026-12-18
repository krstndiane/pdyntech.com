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
              <Card featured={project.featured} className="group relative flex h-full gap-4 p-4 font-mono lg:gap-5 lg:p-5">
                <ViewTransition name={`project-logo-${project.slug}`} share="morph" default="none">
                  <Image src={project.logo} alt="" width={44} height={44} sizes="44px"
                    className={`size-11 shrink-0 rounded-mark object-contain ${project.featured ? "bg-fg p-1" : ""}`} />
                </ViewTransition>
                <div className="flex min-w-0 flex-1 flex-col">
                  <p className="flex items-center justify-between gap-3 text-xs tracking-[0.14em] text-fg lg:text-sm">
                    {project.category}
                    <span aria-hidden="true" className="text-muted transition-colors group-hover:text-accent">Read more →</span>
                  </p>
                  <h3 className="mt-1 text-2xl font-medium lg:text-3xl">
                    {/* Stretched link: the whole card opens the project's page. */}
                    <Link href={`/projects/${project.slug}`} className="after:absolute after:inset-0 after:rounded-card focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-accent">
                      {project.name}
                    </Link>
                  </h3>
                  <p className="mt-1 max-w-[44ch] text-sm leading-snug text-fg/85 lg:text-base">{project.summary}</p>
                  <div className="mt-auto flex flex-wrap items-center justify-between gap-2 pt-2">
                    <a
                      href={project.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="relative z-10 text-sm text-fg underline-offset-4 hover:text-accent hover:underline lg:text-base"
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
        </div>
      </Container>
    </section>
  );
}
