import Link from "next/link";
import { Button } from "@/components/button";
import { Card } from "@/components/card";
import { Container } from "@/components/container";
import { Eyebrow } from "@/components/eyebrow";
import { Headline } from "@/components/headline";
import { LogoLockup } from "@/components/logo";
import { IntroScreen, Reveal } from "@/components/motion";
import { featuredProject } from "@/content/projects";
import { pages } from "@/content/site";

export default function Home() {
  const { eyebrow, headline, sub, primary, secondary } = pages.home;

  return (
    <main className="relative isolate flex-1 bg-hero">
      <IntroScreen />
      <section className="relative flex min-h-[calc(100svh-4.5rem)] items-center overflow-hidden">
        <Container width="wide" padding="compact" className="grid min-h-[calc(100svh-4.5rem)] items-center gap-6 py-16 md:py-20 lg:grid-cols-[minmax(0,4fr)_minmax(260px,0.8fr)]">
          <div className="relative z-10">
            <Eyebrow>{eyebrow}</Eyebrow>
            <Headline lead={headline.lead} accent={headline.accent} breakLeadBeforeLastWord size="home" className="mt-7" />
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted md:text-xl">{sub}</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Button href={primary.href}>{primary.label}</Button>
              <Button href={secondary.href} external={secondary.external} variant="secondary">
                {secondary.label}
              </Button>
            </div>
          </div>

          <div className="relative flex min-h-[22rem] items-center justify-center md:min-h-[32rem]">
            <div aria-hidden className="bg-glow animate-breathe absolute h-[24rem] w-[24rem] rounded-full blur-3xl md:h-[32rem] md:w-[32rem]" />
            <LogoLockup className="relative z-10" />
          </div>
        </Container>
        <a href="#featured" aria-hidden="true" tabIndex={-1} className="absolute bottom-5 left-1/2 -translate-x-1/2 text-2xl text-fg/70 transition-transform hover:translate-y-1 motion-reduce:transition-none">
          ↓
        </a>
      </section>

      <Reveal>
        <section id="featured" className="border-t border-line bg-bg py-8 md:py-10">
          <Container className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-5">
              <Eyebrow className="shrink-0">FEATURED</Eyebrow>
              <Card featured className="flex flex-col gap-2 px-5 py-4 sm:flex-row sm:items-center sm:gap-4">
                <span className="font-display text-lg font-bold">{featuredProject.name}</span>
                <span className="font-mono text-xs text-muted">{featuredProject.badge}</span>
              </Card>
            </div>
            <Link href="/projects" className="font-mono text-sm text-fg transition-colors hover:text-accent">
              Explore all projects <span aria-hidden>→</span>
            </Link>
          </Container>
        </section>
      </Reveal>
    </main>
  );
}
