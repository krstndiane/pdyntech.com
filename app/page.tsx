import Link from "next/link";
import { Button } from "@/components/button";
import { Container } from "@/components/container";
import { Eyebrow } from "@/components/eyebrow";
import { Headline } from "@/components/headline";
import { HeroBackground } from "@/components/hero-background";
import { LogoLockup } from "@/components/logo";
import { IntroScreen, Reveal } from "@/components/motion";
import { featuredProject } from "@/content/projects";
import { pages, site } from "@/content/site";
import { pageMetadata } from "@/lib/server/seo";

export const metadata = pageMetadata({ title: site.tagline, path: "/" });

export default function Home() {
  const { eyebrow, headline, sub, primary, secondary } = pages.home;

  return (
    <main className="flex-1">
      <IntroScreen />
      <section className="relative isolate flex min-h-[calc(100svh-4.5rem-1px)] overflow-hidden">
        <HeroBackground />
        <Container wide className="grid grid-rows-[auto_1fr] items-center gap-12 pt-12 pb-24 sm:pt-16 lg:grid-cols-[69%_1fr] lg:grid-rows-1 lg:gap-0 lg:pt-10 lg:pb-32">
          <div>
            <Eyebrow>{eyebrow}</Eyebrow>
            <Headline {...headline} size="home" />
            <p className="mt-5 max-w-[22em] text-base leading-snug text-muted sm:text-xl xl:text-2xl">{sub}</p>
            <div className="mt-6 flex flex-wrap gap-3 sm:gap-5">
              <Button href={primary.href} className="grow sm:grow-0">{primary.label}</Button>
              <Button href={secondary.href} external={secondary.external} variant="secondary" className="grow sm:grow-0">
                {secondary.label}
              </Button>
            </div>
          </div>

          <div className="relative isolate flex items-center justify-center lg:-mt-6">
            <div aria-hidden="true" className="bg-glow animate-breathe absolute -z-10 -mt-16 size-[34rem] rounded-full lg:size-[42rem]" />
            <LogoLockup />
          </div>
        </Container>
        <a href="#featured" aria-label={featuredProject.name} className="absolute bottom-3 left-1/2 grid size-11 -translate-x-1/2 place-items-center motion-safe:transition-transform motion-safe:hover:translate-y-1">
          <svg aria-hidden="true" width="20" height="12" viewBox="0 0 20 12" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="m2 2 8 8 8-8" />
          </svg>
        </a>
      </section>

      <Reveal>
        <section id="featured" className="scroll-mt-20 border-t border-line py-7">
          <Container wide className="flex flex-wrap items-center justify-between gap-5">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <Eyebrow>Featured</Eyebrow>
              <h2 className="font-display text-lg font-bold">{featuredProject.name}</h2>
              <span className="font-mono text-sm text-muted">{featuredProject.badge}</span>
            </div>
            <Link href={primary.href} className="font-mono text-sm hover:text-accent">
              {primary.label} <span aria-hidden="true">→</span>
            </Link>
          </Container>
        </section>
      </Reveal>
    </main>
  );
}
