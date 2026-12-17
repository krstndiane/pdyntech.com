import Link from "next/link";
import { site } from "@/content/site";
import { Container } from "./container";
import { LogoMark } from "./logo";
import { SiteNavLinks } from "./site-nav-links";

export function SiteNav() {
  return (
    <header className="sticky top-0 z-50 border-b border-line bg-bg/80 backdrop-blur-xl">
      <Container wide className="flex h-[4.5rem] items-center justify-between gap-6">
        <Link href="/" aria-label={`${site.name} home`} className="flex shrink-0 items-center gap-3">
          <LogoMark />
          <span className="font-display text-2xl font-extrabold tracking-[-0.035em] lg:text-[1.7rem] text-fg">
            {site.shortName}
          </span>
        </Link>
        <SiteNavLinks />
      </Container>
    </header>
  );
}
