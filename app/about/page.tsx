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
  const blocks = [
    ...copy.blocks,
    { label: "TEAM", body: site.team.map((member) => member.name).join(" · ") },
  ];

  return (
    <main className="relative isolate flex-1">
      <HeroBackground />
      <Container wide className="relative py-10 lg:pt-8 lg:pb-14">
        <Eyebrow>{copy.eyebrow}</Eyebrow>
        <Headline {...copy.headline} size="about" />
        <p className="mt-3 text-lg text-muted md:text-xl xl:text-[1.65rem]">{copy.sub}</p>

        <div className="mt-6 grid gap-10 lg:grid-cols-[46%_1fr] lg:gap-12">
          <Reveal>
            <Card className="flex items-center gap-4 p-4 sm:gap-8 sm:p-6 xl:gap-10">
              <LogoMark size="card" className="shrink-0" />
              <div className="min-w-0">
                <h2 className="font-sans text-xl font-semibold sm:text-2xl xl:text-[1.75rem]">{founder.name}</h2>
                {founder.role ? <p className="mt-2 font-mono text-xs uppercase tracking-[0.15em] text-muted sm:text-sm">{founder.role}</p> : null}
                {founder.descriptors ? (
                  <p className="mt-3 font-mono text-xs leading-relaxed text-fg sm:text-sm">{founder.descriptors.join(" · ")}</p>
                ) : null}
                {founder.affiliation ? <p className="mt-1 font-mono text-xs text-muted sm:text-sm">{founder.affiliation}</p> : null}
              </div>
            </Card>
          </Reveal>

          <div className="space-y-6 lg:pt-3">
            {blocks.map((block, index) => (
              <Reveal key={block.label} delay={index * 80}>
                <section>
                  <Eyebrow trailing>{block.label}</Eyebrow>
                  <p className="mt-2 max-w-[48ch] font-mono text-sm leading-relaxed md:text-base xl:text-lg">
                    {block.body}
                  </p>
                </section>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </main>
  );
}
