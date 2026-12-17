import { site } from "@/content/site";
import { Container } from "./container";
import { LogoMark } from "./logo";

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-bg">
      <Container wide className="flex flex-col items-center justify-between gap-5 py-4 sm:flex-row">
        <div className="flex items-center gap-3">
          <LogoMark />
          <span className="font-display text-lg font-extrabold tracking-[-0.06em] text-fg">
            {site.shortName}
          </span>
          <span className="font-mono text-xs tracking-[0.2em] text-fg sm:text-sm">
            {site.footer.left.slice(site.shortName.length).trim()}
          </span>
        </div>
        <p className="flex items-center gap-2 text-base text-muted lg:text-lg">
          <span className="font-display text-lg font-bold lg:text-xl text-fg">{site.footer.right.strong}</span>
          <span>{site.footer.right.rest}</span>
        </p>
      </Container>
    </footer>
  );
}
