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
      <Container wide className="relative py-10 lg:pt-16 lg:pb-12">
        <div aria-hidden className="pointer-events-none absolute top-28 right-[6%] hidden w-1/4 opacity-25 md:block">
          <SailboatWatermark />
        </div>
        <div className="relative md:max-w-[64%]">
          <Eyebrow>{copy.eyebrow}</Eyebrow>
          <Headline {...copy.headline} size="recognition" />
          {award ? (
            <>
              <p className="mt-4 text-lg text-fg/85 lg:text-2xl xl:text-[1.65rem]">{award.event}</p>
              <div className="mt-6 flex flex-wrap gap-x-12 gap-y-2 font-mono text-sm text-fg lg:text-xl">
                {stats.map((stat) => <span key={stat}>{stat}</span>)}
              </div>
              <p className="mt-5 max-w-[24em] text-base leading-snug text-fg lg:text-xl">{featuredProject.summary}</p>
              <div className="mt-6 flex flex-wrap items-center gap-5 lg:gap-6">
                <Button href={copy.cta.href} external={copy.cta.external} arrow="→">
                  {copy.cta.label}
                </Button>
                <a
                  href={featuredProject.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-sm text-fg lg:text-base transition-colors hover:text-accent"
                >
                  {featuredProject.domain}
                </a>
              </div>
            </>
          ) : null}
        </div>

        <Reveal>
          <section aria-label={copy.alsoLabel} className="mt-9 w-fit rounded-button border border-line-strong bg-bg/70 px-5 py-3 font-mono">
            <div className="grid gap-3 md:grid-cols-[auto_1fr] md:gap-7">
              <p className="text-sm leading-relaxed tracking-[0.12em] md:text-base">{copy.alsoLabel}</p>
              <ul className="space-y-4 md:space-y-2">
                {recognitionExtras.map((item) => {
                  const segments = [item.award.placement, item.award.event, item.award.detail, item.note].filter(Boolean);
                  return (
                    <li key={item.name} className="text-sm leading-relaxed text-fg/85 md:text-base">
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
