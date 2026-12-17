import { Button } from "@/components/button";
import { Container } from "@/components/container";
import { Eyebrow } from "@/components/eyebrow";
import { HeroBackground } from "@/components/hero-background";
import { Headline } from "@/components/headline";
import { Reveal } from "@/components/motion";
import Image from "next/image";
import { featuredProject, recognitionExtras } from "@/content/projects";
import { pages } from "@/content/site";

import styles from "./scroll/stats.module.css";

function Stat({ text }: { text: string }) {
  // Match a standalone quantity, leaving the ordinal placement untouched.
  const match = /\b(\d+)(\+)?(?!\w)/.exec(text);
  if (!match) return <span>{text}</span>;
  const [quantity, number, plus] = match;
  return (
    <span className="tabular-nums">
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {text.slice(0, match.index)}
        <span data-count={number} className={styles.number}>{number}</span>
        {plus && <span data-plus data-beat>{plus}</span>}
        {text.slice(match.index + quantity.length)}
      </span>
    </span>
  );
}

export function Recognition() {
  const copy = pages.recognition;
  const award = featuredProject.award;
  const stats = award?.detail?.split(", ") ?? [];

  return (
    <section id="recognition" className="relative isolate scroll-mt-(--nav-h) py-10 lg:py-16">
      <HeroBackground />
      <Container wide className="relative py-10 lg:pt-16 lg:pb-12">
        <div data-boat data-beat aria-hidden className="pointer-events-none absolute top-14 right-0 w-1/2 opacity-10 md:top-24 md:right-[3%] md:w-[35%] md:opacity-20">
          <Image src="/brand/sailboat.svg" width={800} height={600} sizes="(min-width: 768px) 35vw, 50vw" alt="" />
        </div>
        <div className="relative md:max-w-[64%]">
          <Eyebrow>{copy.eyebrow}</Eyebrow>
          <Headline {...copy.headline} size="recognition" />
          {award ? (
            <>
              <p className="mt-4 text-lg text-fg/85 lg:text-2xl xl:text-[1.65rem]">{award.event}</p>
              <div className="mt-6 flex flex-wrap gap-x-12 gap-y-2 font-mono text-sm text-fg lg:text-xl">
                {stats.map((stat) => <Stat key={stat} text={stat} />)}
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
      <div data-band aria-hidden="true" className="mt-14 grid h-[calc(8vw+3rem)] items-center overflow-clip">
        <div data-beat className="relative -left-[4%] h-7 w-[154%] -rotate-4 bg-fg md:h-12" />
      </div>
    </section>
  );
}
