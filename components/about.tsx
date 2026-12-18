import Image from "next/image";
import { Card } from "@/components/card";
import { ContactIcon } from "@/components/contact-icon";
import { Container } from "@/components/container";
import { Eyebrow } from "@/components/eyebrow";
import { HeroBackground } from "@/components/hero-background";
import { Headline } from "@/components/headline";
import { LogoMark } from "@/components/logo";
import { NameFold } from "@/components/name-fold";
import { Reveal } from "@/components/motion";
import { pages, site } from "@/content/site";

export function About() {
  const copy = pages.about;
  const founder = site.founder;
  const { name } = copy;

  return (
    <section id="about" className="relative isolate scroll-mt-(--nav-h)">
      <HeroBackground />
      <Container wide data-founder className="relative py-16 lg:py-24">
        <Eyebrow>{copy.eyebrow}</Eyebrow>
        <Headline {...copy.headline} size="about" />
        <p className="mt-3 text-lg text-muted md:text-xl xl:text-[1.65rem]">{copy.sub}</p>

        <div className="mt-6 grid gap-10 lg:grid-cols-[46%_1fr] lg:gap-12">
          <Reveal>
            {/* Photo runs the full height of the text beside it (name to links). */}
            <Card className="flex flex-col gap-5 p-5 sm:flex-row sm:items-stretch sm:gap-6 sm:p-6 xl:gap-8">
              {founder.photo ? (
                <span className="relative aspect-square w-28 shrink-0 overflow-hidden rounded-card shadow-lift sm:aspect-auto sm:w-40 xl:w-48">
                  <Image src={founder.photo} alt={founder.name} fill sizes="(min-width: 1280px) 12rem, (min-width: 640px) 10rem, 7rem"
                    className="object-cover object-[50%_30%]" />
                </span>
              ) : (
                <span className="shrink-0 self-center"><LogoMark size={112} /></span>
              )}
              <div className="min-w-0 flex-1">
                <h3 className="font-sans text-xl font-semibold sm:text-2xl xl:text-[1.75rem]">{founder.name}</h3>
                {founder.role ? <p className="mt-2 font-mono text-xs uppercase tracking-[0.15em] text-muted sm:text-sm">{founder.role}</p> : null}
                {founder.descriptors ? (
                  <ul className="mt-3 space-y-1 font-mono text-xs leading-relaxed text-fg sm:text-sm">
                    {founder.descriptors.map((d) => <li key={d}>{d}</li>)}
                  </ul>
                ) : null}
                {founder.links ? (
                  <p className="mt-4 flex flex-wrap gap-2">
                    {founder.links.map((l) => (
                      <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer"
                        aria-label={`${founder.name} on ${l.label} (opens in a new tab)`}
                        className="inline-flex items-center gap-2 rounded-button border border-line px-3 py-1.5 font-mono text-xs text-fg transition-colors hover:border-line-strong hover:text-accent sm:text-sm [&_svg]:size-4">
                        <ContactIcon name={l.icon} />
                        {l.label}
                      </a>
                    ))}
                  </p>
                ) : null}
              </div>
            </Card>
          </Reveal>

          <Reveal delay={80} className="lg:pt-4">
            <Eyebrow trailing>{name.label}</Eyebrow>
            <div className="mt-6">
              <NameFold word={name.word} keep={name.keep} />
            </div>
            <p className="mt-6 max-w-[52ch] text-base leading-relaxed text-fg/85 md:text-lg">{name.body}</p>
            <p className="mt-6 max-w-[40ch] font-display text-[clamp(1.25rem,2.2vw,1.75rem)] leading-snug font-bold">
              {name.echo.lead} <span className="text-accent">{name.echo.accent}</span>{" "}
              <span className="font-sans font-normal text-fg/70">{name.echo.after}</span>
            </p>
            <p className="mt-6 max-w-[52ch] font-mono text-sm leading-relaxed text-muted">{name.today}</p>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}

/** Second beat of About; rendered after the story section on the home page. */
export function VisionMission() {
  const { eyebrow, title, vision, mission } = pages.about.visionMission;
  const { lead, accent } = vision.statement;
  const words = lead.split(" ");
  const lastSpace = title.lastIndexOf(" ");

  return (
    <div data-vision className="relative isolate overflow-clip py-20 lg:py-32">
      <div aria-hidden="true" className="bg-hero absolute inset-0 -z-10 opacity-50 mask-y-from-65%"
        style={{ backgroundPosition: "left 130% center, left top", backgroundSize: "70% 120%, 100% 100%", backgroundRepeat: "no-repeat" }} />
      <Container wide>
        <Eyebrow>{eyebrow}</Eyebrow>
        <h3 className="mt-9 font-display text-[clamp(2.625rem,6vw,5rem)] leading-none font-extrabold tracking-tight">
          {title.slice(0, lastSpace)} <span className="block">{title.slice(lastSpace + 1)}</span>
        </h3>

        <div className="mt-14">
          <Eyebrow className="[&>span]:w-6">{vision.label}</Eyebrow>
          <p className="mt-4 max-w-[21em] text-balance font-display text-[clamp(1.5rem,3vw,2.25rem)] leading-[1.14] font-bold tracking-tight">
            <span className="sr-only">{lead} {accent}</span>
            <span aria-hidden="true">
              {[...words, ...accent.split(" ")].map((word, index) => (
                <span key={index} data-word data-beat className={index >= words.length ? "text-[color:var(--unlit,var(--pdyn-accent))]" : undefined}>
                  {word}{" "}
                </span>
              ))}
            </span>
          </p>
        </div>
        <div className="mt-12">
          <Eyebrow className="[&>span]:w-6">{mission.label}</Eyebrow>
          <Reveal>
            <p className="mt-4 max-w-[31em] text-lg leading-relaxed text-muted lg:text-2xl">{mission.body}</p>
          </Reveal>
        </div>
      </Container>
    </div>
  );
}
