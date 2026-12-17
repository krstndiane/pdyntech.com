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
      <Container wide className="relative py-10 lg:pt-8 lg:pb-14">
        <Eyebrow>{copy.eyebrow}</Eyebrow>
        <Headline {...copy.headline} />
        <p className="mt-5 max-w-3xl text-lg text-muted md:text-xl">{copy.sub}</p>

        <div className="mt-10 grid gap-9 md:grid-cols-[0.8fr_1.2fr] md:gap-14">
          <Reveal className="space-y-7 md:pt-3">
            {details.map((detail) => (
              <div key={detail.label} className="flex items-center gap-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-input border border-line bg-surface text-fg">
                  <ContactIcon name={detail.icon} />
                </div>
                <div className="min-w-0">
                  <p className="font-mono text-xs tracking-[0.18em] text-fg">{detail.label}</p>
                  {detail.href ? (
                    <a
                      href={detail.href}
                      target={detail.label === "WEB" ? "_blank" : undefined}
                      rel={detail.label === "WEB" ? "noopener noreferrer" : undefined}
                      className="mt-1 block break-words font-mono text-sm text-muted transition-colors hover:text-accent md:text-base"
                    >
                      {detail.value}
                    </a>
                  ) : <p className="mt-1 font-mono text-sm text-muted md:text-base">{detail.value}</p>}
                </div>
              </div>
            ))}
          </Reveal>

          <Reveal>
            <ContactForm />
          </Reveal>
        </div>
      </Container>
    </main>
  );
}
