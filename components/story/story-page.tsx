import Image from "next/image";
import Link from "next/link";
import { ViewTransition } from "react";
import { projects } from "@/content/projects";
import { story, type StoryChapter, type StoryPhoto } from "@/content/story";
import { Button } from "../button";
import { Container } from "../container";
import { Eyebrow } from "../eyebrow";
import { HeroBackground } from "../hero-background";
import { Reveal } from "../motion";
import { StoryScroll } from "./story-scroll";

// The story lives on its own page (/story): a header, then a vertical timeline whose orange line fills
// as you scroll (StoryScroll), each chapter lighting its marker as it passes
// the middle of the screen, and a closing note in Diane's words.

function Quote({ text }: { text: string }) {
  return (
    <blockquote className="border-l-2 border-accent pl-5 font-display text-[clamp(1.125rem,2vw,1.5rem)] leading-snug font-bold text-fg">
      {/* A quote that already ends on a closing quote mark gets no extra marks. */}
      {text.endsWith("\u201d") ? text : <>&ldquo;{text}&rdquo;</>}
    </blockquote>
  );
}

function Photo({ photo, sizes, whole = false, className = "" }: {
  photo: StoryPhoto;
  sizes: string;
  /** Show the full frame: no zoom, no drift. */
  whole?: boolean;
  className?: string;
}) {
  return (
    <div className={`overflow-hidden rounded-card border border-line shadow-lift ${className}`}>
      <Image data-parallax={whole ? undefined : true} src={photo.src} alt={photo.alt} width={photo.width} height={photo.height} sizes={sizes}
        className={`h-auto w-full ${whole ? "" : "scale-110 will-change-transform"}`} />
    </div>
  );
}

// Every chapter sits on the same columns: date, rail, text, photo. The title
// runs across text and photo; --t is its size, so the date and the marker can
// center on its first line at any width.
function Chapter({ chapter, index }: { chapter: StoryChapter; index: number }) {
  const { photos, wide } = chapter;
  return (
    <li data-chapter className="group/ch relative grid grid-cols-[1.75rem_minmax(0,1fr)] gap-x-5 pb-24 [--t:clamp(1.75rem,3.6vw,3rem)] last:pb-4 lg:grid-cols-[8rem_1.75rem_minmax(0,1fr)] lg:gap-x-8 lg:pb-32">
      {/* Marker on the rail: grey until reached, then orange with a soft glow.
          Each time the line reaches it, a ring pulses out (CSS restarts the
          animation whenever data-reached is added again). */}
      <span
        aria-hidden="true"
        className="relative z-10 col-start-1 row-start-1 grid size-7 place-items-center rounded-full border-[3px] border-line-strong bg-bg transition-[border-color,box-shadow] duration-500 group-data-reached/ch:border-[var(--pdyn-marker-light)] group-data-reached/ch:shadow-[0_0_28px_6px_var(--pdyn-marker-glow)] lg:col-start-2 lg:mt-[calc((var(--t)*1.05-1.75rem)/2)]"
      >
        <span className="pdyn-marker-pulse pointer-events-none absolute -inset-[3px] rounded-full border-2 border-[var(--pdyn-marker-light)] opacity-0" />
        <span className="pdyn-marker-pulse pdyn-marker-pulse-late pointer-events-none absolute -inset-[3px] rounded-full border-2 border-[var(--pdyn-marker-light)] opacity-0" />
        <span className="size-3 scale-0 rounded-full bg-[var(--pdyn-marker-light)] transition-transform duration-500 ease-pdyn group-data-reached/ch:scale-100" />
      </span>

      <p className="col-start-2 row-start-1 mt-1.5 font-mono text-xs leading-4 tracking-[0.16em] text-muted uppercase lg:col-start-1 lg:mt-[calc((var(--t)*1.05-1rem)/2)] lg:text-right">
        <span className="text-accent">{String(index + 1).padStart(2, "0")}</span>
        {chapter.when ? <span className="lg:mt-1.5 lg:block"><span className="lg:hidden"> · </span>{chapter.when}</span> : null}
      </p>

      <Reveal className="col-start-2 mt-4 min-w-0 lg:col-start-3 lg:row-start-1 lg:mt-0">
        <h2 className="font-display text-[length:var(--t)] leading-[1.05] font-extrabold tracking-[-0.02em] text-balance">
          {chapter.title}
        </h2>

        <div className={`mt-6 grid gap-x-12 gap-y-10 lg:mt-8 ${photos && !wide ? "md:grid-cols-2" : ""}`}>
          <div className="min-w-0">
            <p className="max-w-[58ch] text-lg leading-relaxed text-fg/80">{chapter.body}</p>
            {chapter.quotes ? (
              <div className="mt-8 max-w-[46ch] space-y-6">
                {chapter.quotes.map((q) => <Quote key={q.slice(0, 24)} text={q} />)}
              </div>
            ) : null}
          </div>

          {photos ? (
            <div className={photos.length > 1 ? "grid grid-cols-2 items-start gap-4" : "min-w-0"}>
              {photos.map((photo, i) => (
                <Photo key={photo.src} photo={photo} whole={wide}
                  sizes={wide ? "(min-width: 1024px) 62rem, 90vw" : photos.length > 1 ? "(min-width: 768px) 15rem, 45vw" : "(min-width: 768px) 30rem, 90vw"}
                  // The second of a pair steps down a little.
                  className={i ? "mt-10" : ""} />
              ))}
            </div>
          ) : null}
        </div>

        {chapter.lineup ? (
          <ul className="mt-10 grid gap-3 min-[30rem]:grid-cols-2 lg:grid-cols-3">
            {projects.map((p) => (
              <li key={p.slug}>
                <Link
                  href={`/projects/${p.slug}`}
                  className="flex items-center gap-3 rounded-card border border-line bg-surface p-3 transition-colors hover:border-line-strong"
                >
                  <Image src={p.logo} alt="" width={40} height={40} sizes="40px"
                    className={`size-10 shrink-0 rounded-mark object-contain ${p.featured ? "bg-fg p-1" : ""}`} />
                  <span className="min-w-0">
                    <span className="block truncate font-display font-bold">{p.name}</span>
                    <span className="block truncate font-mono text-[10px] tracking-[0.12em] text-muted">{p.category}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        ) : null}
      </Reveal>
    </li>
  );
}

/** "Our story / From a food stall to PDYN Tech." Shared by the home teaser and
 *  the story page; the headline morphs between them on navigation. */
function StoryHeader({ level }: { level: "h1" | "h2" }) {
  const Heading = level;
  return (
    <>
      <Eyebrow>{story.eyebrow}</Eyebrow>
      <ViewTransition name="story-title" share="morph" default="none">
        <Heading id="story-title" tabIndex={-1}
          className="mt-6 max-w-[14ch] font-display text-[clamp(2.5rem,7vw,5.5rem)] leading-[0.98] font-extrabold tracking-[-0.03em]">
          {story.headline.lead} <span className="text-accent">{story.headline.accent}</span>
        </Heading>
      </ViewTransition>
      <p className="mt-6 max-w-[44ch] text-lg text-muted sm:text-2xl">{story.sub}</p>
    </>
  );
}

/** Home page: just the opening, plus a clear way into the full story. */
export function StoryTeaser() {
  const n = story.chapters.length;
  const first = story.chapters[0];
  const last = story.chapters[n - 1];
  return (
    <section id="story" aria-labelledby="story-title" className="relative isolate scroll-mt-(--nav-h)">
      <HeroBackground />
      <Container wide className="relative pt-20 pb-20 lg:pt-28 lg:pb-28">
        <StoryHeader level="h2" />

        <Reveal className="mt-12">
          <Link
            href="/story"
            className="group block rounded-panel border border-line bg-surface/70 p-6 transition-colors hover:border-line-strong sm:p-8"
          >
            <span className="flex flex-wrap items-center justify-between gap-3 font-mono text-xs tracking-eyebrow uppercase">
              <span className="text-muted">{n} chapters · {first.when} to now</span>
              <span className="text-fg transition-colors group-hover:text-accent">Read the story <span aria-hidden="true">→</span></span>
            </span>

            {/* A mini timeline: the markers light up one by one on hover. */}
            <span aria-hidden="true" className="relative mt-8 flex items-center justify-between">
              <span className="absolute inset-x-0 top-1/2 h-0.5 -translate-y-1/2 bg-line" />
              <span className="absolute inset-x-0 top-1/2 h-0.5 origin-left -translate-y-1/2 scale-x-0 bg-accent transition-transform duration-1000 ease-pdyn group-hover:scale-x-100 motion-reduce:transition-none" />
              {story.chapters.map((c, i) => (
                <span
                  key={c.title}
                  className="relative grid size-4 place-items-center rounded-full border-2 border-line-strong bg-bg transition-[border-color,box-shadow] duration-300 group-hover:border-[var(--pdyn-marker-light)] group-hover:shadow-[0_0_14px_2px_var(--pdyn-marker-glow)] sm:size-5"
                  style={{ transitionDelay: `${i * 90}ms` }}
                >
                  <span className="size-1.5 scale-0 rounded-full bg-[var(--pdyn-marker-light)] transition-transform duration-300 group-hover:scale-100 sm:size-2"
                    style={{ transitionDelay: `${i * 90}ms` }} />
                </span>
              ))}
              <svg viewBox="0 0 10 16" fill="none" className="relative ml-1 h-4 w-2.5 text-line-strong transition-colors duration-300 group-hover:text-accent"
                style={{ transitionDelay: `${n * 90}ms` }}>
                <path d="M1.5 1.5 L8 8 L1.5 14.5" stroke="currentColor" strokeWidth={2.5} strokeLinecap="square" strokeLinejoin="miter" />
              </svg>
            </span>

            <span className="mt-4 flex justify-between gap-6 font-display text-sm font-bold sm:text-lg">
              <span>{first.title}</span>
              <span className="text-right text-muted">{last.title}</span>
            </span>
          </Link>
        </Reveal>
      </Container>
    </section>
  );
}

/** The full story, its own page. */
export function StoryPage() {
  const { closing } = story;
  return (
    <ViewTransition enter="page-enter" exit="page-exit" default="none">
      <main id="content" className="flex-1 overflow-x-clip pt-(--nav-h)">
        <span aria-hidden="true" className="pdyn-route-sweep" />
        <StoryScroll />

        {/* Hero */}
        <section data-story-hero aria-labelledby="story-title" className="relative isolate">
          <HeroBackground seam={false} />
          <Container wide data-story-hero-inner className="relative pt-10 pb-10 lg:pt-16">
            <Link href="/#story" className="inline-flex items-center gap-2 font-mono text-sm text-muted transition-colors hover:text-fg">
              <span aria-hidden="true">←</span> Back to home
            </Link>
            <div className="mt-10">
              <StoryHeader level="h1" />
            </div>
          </Container>
        </section>

        {/* Timeline */}
        <Container wide className="relative pt-10 pb-24">
          <ol data-story-timeline className="relative">
            {/* Rail: a faint track, and the orange fill driven by scroll. */}
            <span aria-hidden="true" className="absolute top-2 bottom-0 left-3.5 w-0.5 -translate-x-1/2 bg-line lg:left-[calc(8rem+2rem+0.875rem)]" />
            <span aria-hidden="true" data-story-fill
              className="absolute top-2 bottom-0 left-3.5 w-0.5 origin-top -translate-x-1/2 bg-accent lg:left-[calc(8rem+2rem+0.875rem)]"
              style={{ transform: "scaleY(0)" }} />
            {/* Arrowhead riding the end of the fill, pointing down the timeline. */}
            <svg aria-hidden="true" data-story-tip viewBox="0 0 16 10" fill="none"
              className="absolute top-0 left-3.5 z-20 h-2.5 w-4 text-accent opacity-0 lg:left-[calc(8rem+2rem+0.875rem)]"
              style={{ transform: "translate(-50%, 0)" }}>
              <path d="M1.5 1.5 L8 8 L14.5 1.5" stroke="currentColor" strokeWidth={2.5} strokeLinecap="square" strokeLinejoin="miter" />
            </svg>
            {story.chapters.map((chapter, i) => <Chapter key={chapter.title} chapter={chapter} index={i} />)}
          </ol>
        </Container>

        {/* Closing, in Diane's words */}
        <div aria-label="In her words" className="relative isolate">
          <HeroBackground />
          <Container wide className="grid items-center gap-12 py-20 lg:grid-cols-[minmax(0,1fr)_26rem] lg:py-28">
            <Reveal>
              <div className="max-w-[40ch] space-y-8">
                <blockquote className="border-l-2 border-accent pl-5">
                  <p className="text-[clamp(1.125rem,2vw,1.5rem)] leading-snug text-fg/70">{closing.dream.setup}</p>
                  <p className="mt-3 font-display text-[clamp(1.75rem,3.5vw,2.75rem)] leading-[1.08] font-extrabold text-fg">
                    {closing.dream.answer}
                  </p>
                </blockquote>
                {/* Set light, so the answer above stays the one bold line. */}
                {closing.quotes.map((q) => (
                  <p key={q.slice(0, 24)} className="border-l-2 border-line-strong pl-5 text-[clamp(1.125rem,2vw,1.5rem)] leading-snug text-fg/70">
                    &ldquo;{q}&rdquo;
                  </p>
                ))}
              </div>
              <p className="mt-10 font-mono text-sm tracking-[0.08em] text-muted">{closing.signoff}</p>
              <p className="mt-2 font-display text-[clamp(2.5rem,6vw,4.5rem)] leading-none font-extrabold text-accent">{closing.last}</p>
              <div className="mt-10 flex flex-wrap gap-3">
                <Button href="/#projects">See the projects</Button>
                <Button href="/#contact" variant="secondary">Get in touch</Button>
              </div>
            </Reveal>
            <figure className="mx-auto w-full max-w-[26rem] overflow-hidden rounded-panel border border-line shadow-lift">
              <Image data-parallax src={closing.image.src} alt={closing.image.alt} width={closing.image.width}
                height={closing.image.height} sizes="26rem" className="h-auto w-full scale-110 will-change-transform" />
            </figure>
          </Container>
        </div>
      </main>
    </ViewTransition>
  );
}
