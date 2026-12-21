import Link from "next/link";
import { site } from "@/content/site";
import { Container } from "./container";
import { LogoMark, Wordmark } from "./logo";
import { SiteNavLinks } from "./site-nav-links";

export function SiteNav() {
  return (
    <header data-nav className="fixed inset-x-0 top-0 z-50 h-(--nav-h) border-b border-transparent bg-bg/40 backdrop-blur-xl backdrop-saturate-150 data-scrolled:border-line">
      <a href="#content" className="sr-only focus:not-sr-only focus:absolute focus:z-10 focus:bg-bg focus:p-4">Skip to content</a>
      <Container wide className="flex h-full items-center justify-between gap-6">
        <Link href="/#top" data-nav-logo data-beat aria-label={site.name} className="flex shrink-0 items-center gap-3 focus-visible:opacity-100!">
          <LogoMark size={36} />
          <Wordmark />
        </Link>
        <SiteNavLinks />
      </Container>
    </header>
  );
}
