import { ContactForm } from "@/components/contact-form";
import { ContactIcon } from "@/components/contact-icon";
import { Container } from "@/components/container";
import { CopyButton } from "@/components/copy-button";
import { Eyebrow } from "@/components/eyebrow";
import { HeroBackground } from "@/components/hero-background";
import { Headline } from "@/components/headline";
import { Reveal } from "@/components/motion";
import { pages, site } from "@/content/site";

export function Contact() {
  const copy = pages.contact;

  return (
    <section id="contact" className="relative isolate scroll-mt-(--nav-h) min-h-[calc(100svh-var(--nav-h)-4rem)] py-6 lg:pt-8">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-clip mask-t-from-80%">
        <div className="animate-breathe absolute inset-0"><HeroBackground /></div>
      </div>
      <Container wide className="relative py-10 lg:pb-16">
        <Eyebrow>{copy.eyebrow}</Eyebrow>
        <Headline {...copy.headline} />
        <p className="mt-3 text-lg text-muted md:text-xl xl:text-2xl">{copy.sub}</p>

        <div className="mt-10 grid items-stretch gap-6 md:grid-cols-[minmax(18rem,38%)_1fr] lg:gap-8">
          {/* Direct channels: one panel, each row fully clickable. */}
          <Reveal className="h-full min-w-0">
            <div className="flex h-full flex-col rounded-panel border border-line bg-surface/70 p-2 backdrop-blur-sm">
              <p className="px-4 pt-4 pb-3 font-mono text-xs tracking-eyebrow text-muted uppercase">{copy.directLabel}</p>
              <ul className="flex flex-1 flex-col divide-y divide-line">
                {copy.channels.map((detail) => {
                  const row = (
                    <>
                      <span className="grid size-11 shrink-0 place-items-center rounded-button border border-line bg-bg text-fg transition-colors group-hover:border-accent/60 group-hover:text-accent [&_svg]:size-5">
                        <ContactIcon name={detail.icon} />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block font-mono text-[11px] tracking-[0.16em] text-muted">{detail.label}</span>
                        <span className="mt-0.5 block text-[clamp(0.8rem,3.7vw,0.95rem)] text-fg [overflow-wrap:anywhere] sm:text-base md:truncate lg:text-lg">{detail.value}</span>
                      </span>
                    </>
                  );
                  return (
                    <li key={detail.label} className="relative flex flex-1 items-center">
                      {"href" in detail ? (
                        <a
                          href={detail.href}
                          target={"external" in detail ? "_blank" : undefined}
                          rel={"external" in detail ? "noopener noreferrer" : undefined}
                          className={`group flex w-full items-center gap-4 rounded-card px-4 py-4 transition-colors hover:bg-fg/[0.04] ${detail.icon === "mail" ? "md:[&>span:nth-child(2)]:pr-20" : ""}`}
                        >
                          {row}
                          <span aria-hidden="true" className="hidden font-mono text-muted transition-[transform,color] duration-300 ease-pdyn group-hover:translate-x-1 group-hover:text-accent sm:inline">
                            {"external" in detail ? "↗" : "→"}
                          </span>
                          {"external" in detail ? <span className="sr-only">(opens in a new tab)</span> : null}
                        </a>
                      ) : (
                        <div className="group flex w-full items-center gap-4 px-4 py-4">{row}</div>
                      )}
                      {detail.icon === "mail" ? (
                        <span className="absolute top-1/2 right-12 hidden -translate-y-1/2 md:block">
                          <CopyButton value={site.email} label="Copy email address" />
                        </span>
                      ) : null}
                    </li>
                  );
                })}
              </ul>
            </div>
          </Reveal>

          <Reveal className="h-full min-w-0">
            <ContactForm />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
