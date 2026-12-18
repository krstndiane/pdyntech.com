import { ViewTransition } from "react";
import { About, VisionMission } from "@/components/about";
import { StorySection } from "@/components/story/story-page";
import { Contact } from "@/components/contact";
import { Projects } from "@/components/projects";
import { Recognition } from "@/components/recognition";
import { PageScroll } from "@/components/scroll";
import { Button } from "@/components/button";
import { Container } from "@/components/container";
import { Eyebrow } from "@/components/eyebrow";
import { Headline } from "@/components/headline";
import { HeroBackground } from "@/components/hero-background";
import { LogoLockup } from "@/components/logo";
import { IntroScreen } from "@/components/motion";
import { pages, site } from "@/content/site";
import { pageMetadata } from "@/lib/server/seo";

export const metadata = pageMetadata({ title: site.tagline, path: "/" });

export default function Home() {
  const { eyebrow, headline, sub, primary, secondary } = pages.home;

  return (
    <ViewTransition enter="page-enter" exit="page-exit" default="none">
    <main className="flex-1 overflow-x-clip">
      <IntroScreen />
      <section id="top" className="relative flex min-h-svh scroll-mt-(--nav-h) pt-(--nav-h)">
        <div data-beat data-bloom className="pointer-events-none absolute isolate inset-0 overflow-clip"><HeroBackground seam={false} /></div>
        <Container wide className="relative grid grid-rows-[auto_1fr] items-center gap-12 pt-12 pb-24 sm:pt-16 lg:grid-cols-[69%_1fr] lg:grid-rows-1 lg:gap-0 lg:pt-10 lg:pb-32">
          <div data-copy data-beat className="focus-within:opacity-100!">
            <Eyebrow>{eyebrow}</Eyebrow>
            <Headline {...headline} size="home" />
            <p data-rise className="mt-5 max-w-[22em] text-base leading-snug text-muted sm:text-xl xl:text-2xl">{sub}</p>
            <div data-rise className="mt-6 flex flex-wrap gap-3 sm:gap-5">
              <Button href={primary.href} className="grow sm:grow-0">{primary.label}</Button>
              <Button href={secondary.href} external={secondary.external} variant="secondary" arrow="↗" className="grow sm:grow-0">
                {secondary.label}
              </Button>
            </div>
          </div>

          <div className="relative flex items-center justify-center lg:-mt-6">
            <div aria-hidden="true" className="bg-glow pointer-events-none animate-breathe absolute -mt-16 size-[34rem] rounded-full lg:size-[42rem]" />
            <LogoLockup />
          </div>
        </Container>
        <a data-chevron data-beat href={primary.href} aria-label={primary.label} className="absolute bottom-3 left-1/2 focus-visible:opacity-100! grid size-11 -translate-x-1/2 place-items-center motion-safe:transition-transform motion-safe:hover:translate-y-1">
          <svg aria-hidden="true" width="20" height="12" viewBox="0 0 20 12" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="m2 2 8 8 8-8" />
          </svg>
        </a>
      </section>

      <Projects />
      <Recognition />
      <About />
      <StorySection />
      <section aria-label="Vision and mission" className="relative isolate">
        <VisionMission />
      </section>
      <Contact />
      <PageScroll />
    </main>
    </ViewTransition>
  );
}
