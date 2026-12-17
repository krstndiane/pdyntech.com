import { Card } from "@/components/card";
import { Container } from "@/components/container";
import { Eyebrow } from "@/components/eyebrow";
import { HeroBackground } from "@/components/hero-background";
import { Headline } from "@/components/headline";
import { LogoMark } from "@/components/logo";
import { Reveal } from "@/components/motion";
import { pages, site } from "@/content/site";

export function About() {
  const copy = pages.about;
  const founder = site.founder;
  const { studentLed } = copy;

  return (
    <section id="about" className="relative isolate scroll-mt-(--nav-h)">
      <HeroBackground />
      <Container wide data-founder className="relative py-16 lg:py-24">
        <Eyebrow>{copy.eyebrow}</Eyebrow>
        <Headline {...copy.headline} size="about" />
        <p className="mt-3 text-lg text-muted md:text-xl xl:text-[1.65rem]">{copy.sub}</p>

        <div className="mt-6 grid gap-10 lg:grid-cols-[46%_1fr] lg:gap-12">
          <Reveal>
            <Card className="flex items-center gap-3 p-3 sm:gap-8 sm:p-6 xl:gap-10">
              <LogoMark size={112} />
              <div className="min-w-0">
                <h3 className="font-sans text-xl font-semibold sm:text-2xl xl:text-[1.75rem]">{founder.name}</h3>
                {founder.role ? <p className="mt-2 font-mono text-xs uppercase tracking-[0.15em] text-muted sm:text-sm">{founder.role}</p> : null}
                {founder.descriptors ? (
                  <p className="mt-3 font-mono text-xs leading-relaxed text-fg sm:text-sm">{founder.descriptors.join(" · ")}</p>
                ) : null}
                {founder.affiliation ? <p className="mt-1 font-mono text-xs text-muted sm:text-sm">{founder.affiliation}</p> : null}
              </div>
            </Card>
          </Reveal>

          <Reveal delay={80} className="lg:pt-4">
            <Eyebrow trailing>{studentLed.label}</Eyebrow>
            <p className="mt-3 max-w-[48ch] font-mono text-sm leading-relaxed md:text-base xl:text-lg">
              {studentLed.body}
            </p>
          </Reveal>
        </div>
      </Container>
      <VisionMission />
    </section>
  );
}

function VisionMission() {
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
