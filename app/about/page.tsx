import { Card } from "@/components/card";
import { Container } from "@/components/container";
import { Eyebrow } from "@/components/eyebrow";
import { HeroBackground } from "@/components/hero-background";
import { Headline } from "@/components/headline";
import { LogoMark } from "@/components/logo";
import { Reveal } from "@/components/motion";
import { pages, site } from "@/content/site";
import { pageMetadata } from "@/lib/server/seo";

export const metadata = pageMetadata({ title: "About", path: "/about" });

export default function AboutPage() {
  const copy = pages.about;
  const founder = site.founder;

  return (
    <main className="relative isolate flex-1">
      <HeroBackground />
      <Container wide className="relative py-10 lg:pt-8 lg:pb-14">
        <Eyebrow>{copy.eyebrow}</Eyebrow>
        <Headline {...copy.headline} size="about" />
        <p className="mt-5 text-lg text-muted md:text-xl">{copy.sub}</p>

        <div className="mt-12 grid gap-10 md:grid-cols-2 md:gap-16">
          <Reveal>
            <Card className="flex items-center gap-5 p-5 md:gap-8 md:p-7">
              <LogoMark size="card" className="shrink-0" />
              <div className="min-w-0">
                <h2 className="font-sans text-xl font-semibold md:text-2xl">{founder.name}</h2>
                {founder.role ? <p className="mt-2 font-mono text-xs uppercase tracking-[0.15em] text-muted md:text-sm">{founder.role}</p> : null}
                {founder.descriptors ? (
                  <p className="mt-3 font-mono text-xs leading-relaxed text-fg md:text-sm">{founder.descriptors.join(" · ")}</p>
                ) : null}
                {founder.affiliation ? <p className="mt-1 font-mono text-xs text-muted md:text-sm">{founder.affiliation}</p> : null}
              </div>
            </Card>
          </Reveal>

          <div className="space-y-7 md:pt-1">
            {copy.blocks.map((block) => (
              <Reveal key={block.label}>
                <section>
                  <Eyebrow trailing className="text-xs">{block.label}</Eyebrow>
                  <p className="mt-3 font-mono text-sm leading-relaxed text-fg md:text-base">{block.body}</p>
                </section>
              </Reveal>
            ))}
            <Reveal>
              <section>
                <Eyebrow trailing className="text-xs">TEAM</Eyebrow>
                <p className="mt-3 font-mono text-sm leading-relaxed text-fg md:text-base">{site.team.map((member) => member.name).join(" · ")}</p>
              </section>
            </Reveal>
          </div>
        </div>
      </Container>
    </main>
  );
}
