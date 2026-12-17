import { Button } from "@/components/button";
import { Container } from "@/components/container";
import { Eyebrow } from "@/components/eyebrow";
import { HeroBackground } from "@/components/hero-background";
import { Headline } from "@/components/headline";
import { Reveal } from "@/components/motion";
import { SailboatWatermark } from "@/components/sailboat-watermark";
import { featuredProject, recognitionExtras } from "@/content/projects";
import { pages } from "@/content/site";
import { pageMetadata } from "@/lib/server/seo";

export const metadata = pageMetadata({ title: "Recognition", path: "/recognition" });

export default function RecognitionPage() {
  const copy = pages.recognition;
  const award = featuredProject.award;
  const stats = award?.detail?.split(", ") ?? [];

  return (
    <main className="relative isolate flex-1">
      <HeroBackground />
      <Container wide className="relative py-10 lg:pt-8 lg:pb-14">
        <div aria-hidden className="pointer-events-none absolute right-0 top-24 hidden h-[28rem] w-[34rem] opacity-20 md:block">
          <SailboatWatermark />
        </div>
        <div className="relative z-10 max-w-3xl">
          <Eyebrow>{copy.eyebrow}</Eyebrow>
          <Headline {...copy.headline} size="recognition" />
          {award ? (
            <>
              <p className="mt-6 text-lg text-muted md:text-xl">{award.event}</p>
              <div className="mt-7 flex flex-wrap gap-x-10 gap-y-3 font-mono text-sm text-fg md:text-base">
                {stats.map((stat) => <span key={stat}>{stat}</span>)}
              </div>
              <p className="mt-6 max-w-2xl text-base leading-relaxed text-muted md:text-lg">{featuredProject.summary}</p>
              <div className="mt-8 flex flex-wrap items-center gap-5">
                <Button href={copy.cta.href} external={copy.cta.external} arrow="→">
                  {copy.cta.label}
                </Button>
                <a
                  href={featuredProject.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-sm text-fg transition-colors hover:text-accent"
                >
                  {featuredProject.domain}
                </a>
              </div>
            </>
          ) : null}
        </div>

        <Reveal>
          <section aria-label={copy.alsoLabel} className="relative z-10 mt-12 max-w-5xl rounded-card border border-line bg-bg/70 p-5 backdrop-blur-sm md:mt-16 md:p-6">
            <div className="grid gap-5 md:grid-cols-[auto_1fr] md:gap-8">
              <p className="font-mono text-sm tracking-[0.16em] text-fg">{copy.alsoLabel}</p>
              <ul className="space-y-4">
                {recognitionExtras.map((item) => {
                  const segments = [item.award.placement, item.award.event, item.award.detail, item.note].filter(Boolean);
                  return (
                    <li key={item.name} className="font-mono text-sm leading-relaxed text-muted md:text-base">
                      {item.url ? (
                        <a href={item.url} target="_blank" rel="noopener noreferrer" className="text-fg underline decoration-line-strong underline-offset-4 hover:text-accent">
                          {item.name}
                        </a>
                      ) : <span className="text-fg">{item.name}</span>}
                      <span> · {segments.join(" · ")}</span>
                    </li>
                  );
                })}
              </ul>
            </div>
          </section>
        </Reveal>
      </Container>
    </main>
  );
}
