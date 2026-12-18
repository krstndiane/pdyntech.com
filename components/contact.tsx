import { ContactForm } from "@/components/contact-form";
import { ContactIcon } from "@/components/contact-icon";
import { Container } from "@/components/container";
import { Eyebrow } from "@/components/eyebrow";
import { HeroBackground } from "@/components/hero-background";
import { Headline } from "@/components/headline";
import { Reveal } from "@/components/motion";
import { pages } from "@/content/site";

export function Contact() {
  const copy = pages.contact;

  return (
    <section id="contact" className="relative isolate scroll-mt-(--nav-h) min-h-[calc(100svh-var(--nav-h)-4rem)] py-6 lg:pt-8">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-clip mask-t-from-80%">
        <div className="animate-breathe absolute inset-0"><HeroBackground /></div>
      </div>
      <Container wide className="relative py-10 lg:pb-5">
        <Eyebrow>{copy.eyebrow}</Eyebrow>
        <Headline {...copy.headline} />
        <p className="mt-3 text-lg text-muted md:text-xl xl:text-2xl">{copy.sub}</p>

        <div className="mt-5 grid gap-8 md:grid-cols-[minmax(18rem,35%)_1fr] md:gap-6">
          <Reveal>
            <dl className="space-y-6 md:pt-6 lg:space-y-9">
              {copy.channels.map((detail) => (
                <div key={detail.label} className="grid grid-cols-[auto_1fr] items-center gap-x-4 gap-y-1 font-mono">
                  <dt className="contents">
                    <span className="row-span-2 grid size-12 place-items-center rounded-input border border-line bg-surface">
                      <ContactIcon name={detail.icon} />
                    </span>
                    <span className="text-sm tracking-[0.16em] lg:text-base">{detail.label}</span>
                  </dt>
                  <dd className="min-w-0 text-sm text-fg/85 lg:text-base xl:text-lg">
                    {"href" in detail ? (
                      <a
                        href={detail.href}
                        target={"external" in detail ? "_blank" : undefined}
                        rel={"external" in detail ? "noopener noreferrer" : undefined}
                        className="break-words transition-colors hover:text-accent"
                      >
                        {detail.value}
                      </a>
                    ) : detail.value}
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>

          <Reveal>
            <ContactForm />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
