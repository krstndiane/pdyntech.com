import Image from "next/image";
import Link from "next/link";
import { site } from "@/content/site";
import { ContactIcon } from "./contact-icon";
import { Container } from "./container";
import { LogoMark } from "./logo";

// Three columns on desktop (copyright, lockup, contact), stacked and centered
// on phones with the lockup first.
export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-bg">
      <Container wide className="grid items-center gap-6 py-8 text-center sm:grid-cols-3 sm:py-10 sm:text-left">
        <p className="order-3 text-sm text-muted sm:order-1">{site.footer.copyright}</p>

        <Link
          href="/#top"
          aria-label={`${site.name}, back to top`}
          className="order-1 flex items-center justify-center gap-3 justify-self-center sm:order-2"
        >
          <LogoMark size={44} />
          <Image
            src="/brand/pdyn-wordmark-white.png"
            alt=""
            width={1310}
            height={440}
            sizes="132px"
            className="h-11 w-auto"
          />
        </Link>

        <div className="order-2 flex items-center justify-center gap-5 text-sm text-muted sm:order-3 sm:justify-end">
          <a href={`mailto:${site.email}`} className="transition-colors hover:text-fg">
            {site.email}
          </a>
          <a
            href={site.founderFacebook}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${site.footer.facebookLabel} (opens in a new tab)`}
            className="grid size-9 place-items-center rounded-button border border-line transition-colors hover:border-line-strong hover:text-fg [&_svg]:size-4.5"
          >
            <ContactIcon name="facebook" />
          </a>
        </div>
      </Container>
    </footer>
  );
}
