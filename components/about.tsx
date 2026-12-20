import Image from "next/image";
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
          {/* Founder: no frames. The cut-out portrait stands in an accent glow
              and dissolves at the bottom; her details are open type beside it.
              On desktop the block matches the height of the next column. */}
          <Reveal className="h-full lg:pt-4">
            <div className="grid h-full sm:grid-cols-[52%_1fr] sm:items-center sm:gap-4">
              <figure className="relative isolate h-[26rem] sm:h-full sm:min-h-[28rem]">
                <span aria-hidden="true" className="bg-glow absolute top-1/2 left-1/2 -z-10 size-[135%] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-75" />
                {founder.photo ? (
                  <Image src={founder.photo} alt={founder.name} fill
                    sizes="(min-width: 640px) 340px, 300px"
                    className="object-contain object-bottom mask-b-from-45% mask-b-to-94%" />
                ) : (
                  <span className="absolute inset-0 grid place-items-center"><LogoMark size={120} /></span>
                )}
              </figure>

              <div className="relative -mt-14 sm:mt-0">
                {founder.role ? (
                  <p className="flex items-center gap-3 font-mono text-xs tracking-[0.15em] text-accent uppercase">
                    <span aria-hidden="true" className="h-0.5 w-6 bg-accent" />{founder.role}
                  </p>
                ) : null}
                <h3 className="mt-4 font-display text-[clamp(1.75rem,2.5vw,2.25rem)] leading-[1.05] font-extrabold tracking-[-0.02em]">{founder.name}</h3>
                {founder.descriptors ? (
                  <ul className="mt-6 space-y-3.5">
                    {founder.descriptors.map((d) => {
                      // "Role, place": the role leads, the place sits under it.
                      const cut = d.indexOf(", ");
                      return (
                        <li key={d}>
                          <span className="block text-base font-medium text-fg">{cut < 0 ? d : d.slice(0, cut)}</span>
                          {cut < 0 ? null : <span className="block text-sm leading-snug text-muted">{d.slice(cut + 2)}</span>}
                        </li>
                      );
                    })}
                  </ul>
                ) : null}
                {founder.links ? (
                  <p className="mt-6 flex flex-wrap gap-x-5 gap-y-2">
                    {founder.links.map((l) => (
                      <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer"
                        aria-label={`${founder.name} on ${l.label} (opens in a new tab)`}
                        className="inline-flex min-h-8 items-center gap-2 text-sm text-fg underline-offset-4 transition-colors hover:text-accent hover:underline [&_svg]:size-4">
                        <ContactIcon name={l.icon} />
                        {l.label}
                      </a>
                    ))}
                  </p>
                ) : null}
              </div>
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
