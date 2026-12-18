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
          {/* Founder: the portrait stands on its own, and her details sit in a
              card beside it. On desktop both run the full height of the
              column next to them; on phones the photo sits above the card. */}
          <Reveal className="h-full lg:pt-4">
            <div className="grid h-full gap-4 sm:grid-cols-[40%_1fr]">
              <figure className="relative aspect-[4/5] overflow-hidden rounded-panel shadow-[0_24px_60px_-24px_var(--pdyn-marker-glow)] sm:aspect-auto sm:min-h-[26rem]">
                {founder.photo ? (
                  <Image src={founder.photo} alt={founder.name} fill
                    sizes="(min-width: 1024px) 18vw, (min-width: 640px) 40vw, 100vw" className="object-cover object-[50%_28%]" />
                ) : (
                  <span className="absolute inset-0 grid place-items-center bg-surface"><LogoMark size={120} /></span>
                )}
              </figure>

              <Card className="flex h-full flex-col justify-center p-5 sm:p-6">
                <h3 className="font-sans text-xl font-semibold sm:text-2xl">{founder.name}</h3>
                {founder.role ? <p className="mt-1.5 font-mono text-xs uppercase tracking-[0.15em] text-accent sm:text-sm">{founder.role}</p> : null}
                {founder.descriptors ? (
                  <ul className="mt-4 space-y-2.5 border-t border-line pt-4 font-mono text-xs leading-relaxed text-fg/85 sm:text-sm">
                    {founder.descriptors.map((d) => <li key={d}>{d}</li>)}
                  </ul>
                ) : null}
                {founder.links ? (
                  <p className="mt-5 flex flex-wrap gap-2">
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
              </Card>
            </div>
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
        <h2 className="mt-9 font-display text-[clamp(2.625rem,6vw,5rem)] leading-none font-extrabold tracking-tight">
          {title.slice(0, lastSpace)} <span className="text-accent">{title.slice(lastSpace + 1)}</span>
        </h2>

        <div className="mt-14 grid items-stretch gap-10 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:gap-16">
          <div>
            <Eyebrow className="[&>span]:w-6">{vision.label}</Eyebrow>
            <p className="mt-5 max-w-[21em] text-balance font-display text-[clamp(1.75rem,3.4vw,2.75rem)] leading-[1.12] font-bold tracking-tight">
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
          <Reveal className="h-full">
            <div className="flex h-full flex-col justify-center rounded-panel border border-line bg-surface/70 p-7 lg:p-9">
              <Eyebrow className="[&>span]:w-6">{mission.label}</Eyebrow>
              <p className="mt-5 text-lg leading-relaxed text-fg/85 lg:text-xl">{mission.body}</p>
            </div>
          </Reveal>
        </div>
      </Container>
    </div>
  );
}
