import { ContactForm } from "@/components/contact-form";
import { ContactIcon } from "@/components/contact-icon";
import { Container } from "@/components/container";
import { Eyebrow } from "@/components/eyebrow";
import { HeroBackground } from "@/components/hero-background";
import { Headline } from "@/components/headline";
import { Reveal } from "@/components/motion";
import { pages, site } from "@/content/site";
import { pageMetadata } from "@/lib/server/seo";

export const metadata = pageMetadata({ title: "Contact", path: "/contact" });

export default function ContactPage() {
  const copy = pages.contact;
  const details = [
    { label: "EMAIL", value: site.email, href: `mailto:${site.email}`, icon: "email" as const },
    { label: "LOCATION", value: site.location, icon: "location" as const },
    { label: "WEB", value: site.web, href: site.url, icon: "web" as const },
  ];

  return (
    <main className="relative isolate flex-1">
      <HeroBackground />
      <Container wide className="relative py-10 lg:pb-5">
        <Eyebrow>{copy.eyebrow}</Eyebrow>
        <Headline {...copy.headline} />
        <p className="mt-3 text-lg text-muted md:text-xl xl:text-2xl">{copy.sub}</p>

        <div className="mt-5 grid gap-8 md:grid-cols-[minmax(18rem,35%)_1fr] md:gap-6">
          <Reveal>
            <dl className="space-y-6 md:pt-6 lg:space-y-9">
              {details.map((detail) => (
                <div key={detail.label} className="grid grid-cols-[auto_1fr] items-center gap-x-4 gap-y-1 font-mono">
                  <dt className="contents">
                    <span className="row-span-2 grid size-12 place-items-center rounded-input border border-line bg-surface">
                      <ContactIcon name={detail.icon} />
                    </span>
                    <span className="text-sm tracking-[0.16em] lg:text-base">{detail.label}</span>
                  </dt>
                  <dd className="min-w-0 text-sm text-fg/85 lg:text-base xl:text-lg">
                    {detail.href ? (
                      <a
                        href={detail.href}
                        target={detail.icon === "web" ? "_blank" : undefined}
                        rel={detail.icon === "web" ? "noopener noreferrer" : undefined}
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
    </main>
  );
}
