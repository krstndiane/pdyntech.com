import Image from "next/image";
import { ViewTransition } from "react";
import Link from "next/link";
import type { Project } from "@/content/projects";
import type { ProjectDetail } from "@/content/project-details";
import { Button } from "./button";
import { Container } from "./container";
import { Eyebrow } from "./eyebrow";
import { HeroBackground } from "./hero-background";

// One project's page: hero, landing-page preview, the story, and an
// "at a glance" sidebar. Copy comes from content/projects.ts (card facts)
// and content/project-details.ts (long form).

const isRepo = (url: string) => url.includes("github.com/");

/** Landing-page capture from public/showcase, if there is one. */
const SHOTS = new Set(["sinag", "segue", "imy", "sailo", "bantay-ilog", "tulongai"]);

function SectionTitle({ children }: { children: string }) {
  return <h2 className="font-mono text-sm tracking-eyebrow text-muted uppercase">{children}</h2>;
}

function BrowserFrame({ project }: { project: Project }) {
  return (
    <figure className="overflow-hidden rounded-card border border-line bg-surface shadow-lift">
      <div aria-hidden="true" className="flex items-center gap-1.5 border-b border-line px-4 py-2.5">
        <span className="size-2 rounded-full bg-line-strong" />
        <span className="size-2 rounded-full bg-line-strong" />
        <span className="size-2 rounded-full bg-line-strong" />
        <span className="ml-3 min-w-0 truncate rounded-input bg-surface-2 px-2.5 py-0.5 font-mono text-xs text-subtle">
          {project.domain}
        </span>
      </div>
      <div className="relative aspect-[16/10]">
        <Image
          src={`/showcase/${project.slug}.jpg`}
          alt={`The ${project.name} landing page`}
          fill
          preload
          sizes="(min-width: 1024px) 42rem, 100vw"
          className="object-cover object-left-top"
        />
      </div>
    </figure>
  );
}

function DemoPlayer({ project }: { project: Project }) {
  const demo = project.demo;
  if (!demo) return null;
  const title = `${project.name} demo video`;
  return (
    <div className="relative aspect-video overflow-hidden rounded-card border border-line bg-void">
      {demo.embed.endsWith(".mp4") ? (
        <video
          src={demo.embed}
          poster={SHOTS.has(project.slug) ? `/showcase/${project.slug}.jpg` : undefined}
          controls
          playsInline
          preload="none"
          aria-label={title}
          className="absolute inset-0 size-full object-contain"
        />
      ) : (
        <iframe
          src={demo.embed.includes("youtube") ? `${demo.embed}?rel=0` : demo.embed}
          title={title}
          loading="lazy"
          allow="encrypted-media; picture-in-picture; fullscreen"
          className="absolute inset-0 size-full"
        />
      )}
    </div>
  );
}

export function ProjectPage({
  project,
  detail,
  prev,
  next,
}: {
  project: Project;
  detail: ProjectDetail;
  prev: Project;
  next: Project;
}) {
  const siteLive = detail.siteLive !== false;
  const repo = isRepo(project.url);
  const award = project.award;

  return (
    <ViewTransition enter="page-enter" exit="page-exit" default="none">
    <main id="content" className="flex-1 overflow-x-clip pt-(--nav-h)">
      {/* New-page cue: an orange line sweeps under the nav as the page opens. */}
      <span aria-hidden="true" className="pdyn-route-sweep" />
      {/* Hero */}
      <section aria-labelledby="project-title" className="relative isolate">
        <HeroBackground seam={false} />
        <Container wide className="relative pt-8 pb-14 lg:pt-12 lg:pb-20">
          <Link
            href="/#projects"
            className="inline-flex items-center gap-2 font-mono text-sm text-muted transition-colors hover:text-fg"
          >
            <span aria-hidden="true">←</span> All projects
          </Link>

          <div className="mt-10 grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,42rem)]">
            <div>
              <div className="flex items-center gap-4">
                {/* Same name as the lineup card's logo: it morphs across pages. */}
                <ViewTransition name={`project-logo-${project.slug}`} share="morph" default="none">
                  <Image
                    src={project.logo}
                    alt=""
                    width={56}
                    height={56}
                    sizes="56px"
                    className={`size-14 shrink-0 rounded-mark object-contain ${project.featured ? "bg-fg p-1.5" : ""}`}
                  />
                </ViewTransition>
                <Eyebrow>{project.category}</Eyebrow>
              </div>
              <h1
                id="project-title"
                tabIndex={-1}
                className="mt-6 font-display text-[clamp(2.75rem,7vw,5.5rem)] leading-none font-extrabold tracking-[-0.03em]"
              >
                {project.name}
              </h1>
              <p className="mt-5 max-w-[32ch] text-lg leading-snug text-muted sm:text-2xl">{project.summary}</p>

              <p className="mt-6 flex flex-wrap items-center gap-x-4 gap-y-2 font-mono text-xs tracking-[0.14em] uppercase">
                <span className="rounded-full border border-line-strong px-3 py-1 text-fg">{detail.status.label}</span>
                {project.badge && <span className="text-accent">{project.badge}</span>}
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                {(siteLive || repo) && (
                  <Button href={project.url} external arrow="↗">
                    {repo ? "View the code" : project.domain.includes("/") ? "Visit the live site" : `Visit ${project.domain}`}
                  </Button>
                )}
                {project.demo && (
                  <Button href="#demo" variant="secondary">
                    Watch the demo
                  </Button>
                )}
              </div>
            </div>

            {SHOTS.has(project.slug) && <BrowserFrame project={project} />}
          </div>
        </Container>
      </section>

      {/* Story + at a glance */}
      <Container wide className="grid gap-14 border-t border-line pt-14 pb-20 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-20">
        <article className="min-w-0 space-y-16">
          {detail.problem && (
            <section className="space-y-4">
              <SectionTitle>The problem</SectionTitle>
              <p className="max-w-[30ch] font-display text-[clamp(1.5rem,3vw,2.25rem)] leading-tight font-bold">
                {detail.problem}
              </p>
            </section>
          )}

          <section className="space-y-4">
            <SectionTitle>Overview</SectionTitle>
            {detail.overview.map((p) => (
              <p key={p.slice(0, 24)} className="max-w-[62ch] text-lg leading-relaxed text-fg/85">
                {p}
              </p>
            ))}
          </section>

          {project.demo && (
            <section id="demo" className="scroll-mt-[calc(var(--nav-h)+1.5rem)] space-y-5">
              <SectionTitle>Demo</SectionTitle>
              <DemoPlayer project={project} />
            </section>
          )}

          {detail.audience && (
            <section className="space-y-5">
              <SectionTitle>Who it&apos;s for</SectionTitle>
              <ul className="grid gap-3 sm:grid-cols-2">
                {detail.audience.map((a) => (
                  <li key={a.who} className="rounded-card border border-line bg-surface p-5">
                    <p className="font-display text-lg font-bold">{a.who}</p>
                    <p className="mt-2 text-muted">{a.what}</p>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {detail.steps && (
            <section className="space-y-5">
              <SectionTitle>{detail.steps.title}</SectionTitle>
              <ol className="divide-y divide-line border-y border-line">
                {detail.steps.items.map((s, i) => (
                  <li key={s.name} className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-x-4 py-5 sm:grid-cols-[3rem_9rem_minmax(0,1fr)]">
                    <span className="font-mono text-sm text-accent">{String(i + 1).padStart(2, "0")}</span>
                    <span className="font-display font-bold">{s.name}</span>
                    <span className="col-start-2 mt-1 text-muted sm:col-start-3 sm:mt-0">{s.text}</span>
                  </li>
                ))}
              </ol>
            </section>
          )}

          {detail.lists?.map((list) => (
            <section key={list.title} className="space-y-5">
              <SectionTitle>{list.title}</SectionTitle>
              <ul className="space-y-3">
                {list.items.map((item) => (
                  <li key={item} className="flex gap-3 text-lg leading-snug text-fg/85">
                    <span aria-hidden="true" className="mt-[0.6em] h-0.5 w-3 shrink-0 bg-line-strong" />
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          ))}

          {detail.figures && (
            <section className="space-y-5">
              <SectionTitle>By the numbers</SectionTitle>
              <dl className="grid grid-cols-2 gap-3 lg:grid-cols-4">
                {detail.figures.items.map((f) => (
                  <div key={f.label} className="rounded-card border border-line bg-surface p-5">
                    <dt className="sr-only">{f.label}</dt>
                    <dd className="font-display text-3xl font-bold">{f.value}</dd>
                    <dd className="mt-1 text-sm text-muted">{f.label}</dd>
                  </div>
                ))}
              </dl>
              {detail.figures.note && <p className="font-mono text-xs text-subtle">{detail.figures.note}</p>}
            </section>
          )}

          {detail.limit && (
            <section className="rounded-card border border-line p-6">
              <SectionTitle>What it can&apos;t do</SectionTitle>
              <p className="mt-3 text-lg leading-snug text-fg/85">{detail.limit}</p>
            </section>
          )}
        </article>

        {/* At a glance */}
        <aside aria-label="At a glance" className="lg:sticky lg:top-[calc(var(--nav-h)+2rem)] lg:self-start">
          <dl className="divide-y divide-line rounded-card border border-line bg-surface">
            <div className="p-5">
              <dt className="font-mono text-xs tracking-eyebrow text-muted uppercase">Status</dt>
              <dd className="mt-2 font-medium">{detail.status.label}</dd>
              {detail.status.note && <dd className="mt-1 text-sm text-muted">{detail.status.note}</dd>}
            </div>
            <div className="p-5">
              <dt className="font-mono text-xs tracking-eyebrow text-muted uppercase">Category</dt>
              <dd className="mt-2 font-mono text-sm tracking-[0.12em]">{project.category}</dd>
            </div>
            {detail.builtFor && (
              <div className="p-5">
                <dt className="font-mono text-xs tracking-eyebrow text-muted uppercase">Built for</dt>
                <dd className="mt-2 font-medium">{detail.builtFor}</dd>
              </div>
            )}
            {award && (
              <div className="p-5">
                <dt className="font-mono text-xs tracking-eyebrow text-muted uppercase">Recognition</dt>
                <dd className="mt-2 font-medium text-accent">{[award.placement, award.event].filter(Boolean).join(", ")}</dd>
                {award.detail && <dd className="mt-1 text-sm text-muted">{award.detail}</dd>}
              </div>
            )}
            {detail.stack && (
              <div className="p-5">
                <dt className="font-mono text-xs tracking-eyebrow text-muted uppercase">Built with</dt>
                <dd className="mt-3 flex flex-wrap gap-2">
                  {detail.stack.map((t) => (
                    <span key={t} className="rounded-input border border-line px-2 py-1 font-mono text-xs text-fg/85">
                      {t}
                    </span>
                  ))}
                </dd>
              </div>
            )}
            {/* Nothing to link yet (e.g. imy before launch): no empty box. */}
            {(siteLive || project.demo || detail.links?.length) ? (
              <div className="p-5">
                <dt className="font-mono text-xs tracking-eyebrow text-muted uppercase">Links</dt>
                <dd className="mt-3">
                  <ul className="space-y-2 text-sm">
                    {siteLive && (
                      <li>
                        <a href={project.url} target="_blank" rel="noopener noreferrer" className="break-all text-fg underline-offset-4 hover:text-accent hover:underline">
                          {project.domain} <span aria-hidden="true">↗</span>
                        </a>
                      </li>
                    )}
                    {project.demo && (
                      <li>
                        <a href={project.demo.url} target="_blank" rel="noopener noreferrer" className="text-fg underline-offset-4 hover:text-accent hover:underline">
                          Demo video <span aria-hidden="true">↗</span>
                        </a>
                      </li>
                    )}
                    {detail.links?.map((l) => (
                      <li key={l.href}>
                        <a href={l.href} target="_blank" rel="noopener noreferrer" className="text-fg underline-offset-4 hover:text-accent hover:underline">
                          {l.label} <span aria-hidden="true">↗</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            ) : null}
          </dl>
        </aside>
      </Container>

      {/* Previous / next */}
      <nav aria-label="More projects" className="border-t border-line">
        <Container wide className="grid gap-3 py-10 sm:grid-cols-2">
          {[
            { p: prev, dir: "Previous" },
            { p: next, dir: "Next" },
          ].map(({ p, dir }) => (
            <Link
              key={dir}
              href={`/projects/${p.slug}`}
              className={`group flex items-center gap-4 rounded-card border border-line bg-surface p-5 transition-colors hover:border-line-strong ${dir === "Next" ? "sm:flex-row-reverse sm:text-right" : ""}`}
            >
              <Image
                src={p.logo}
                alt=""
                width={44}
                height={44}
                sizes="44px"
                className={`size-11 shrink-0 rounded-mark object-contain ${p.featured ? "bg-fg p-1" : ""}`}
              />
              <span className="min-w-0">
                <span className="block font-mono text-xs tracking-eyebrow text-muted uppercase">
                  {dir === "Previous" ? "← Previous" : "Next →"}
                </span>
                <span className="mt-1 block font-display text-xl font-bold group-hover:text-accent">{p.name}</span>
              </span>
            </Link>
          ))}
        </Container>
      </nav>
    </main>
    </ViewTransition>
  );
}
