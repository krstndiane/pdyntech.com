import { site } from "@/content/site";
import { Container } from "./container";
import { LogoMark } from "./logo";

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-bg">
      <Container className="flex flex-col items-center justify-between gap-5 py-6 sm:flex-row">
        <div className="flex items-center gap-3">
          <LogoMark />
          <span className="font-display text-lg font-extrabold tracking-[-0.06em] text-fg">
            {site.shortName}
          </span>
          <span className="font-mono text-[0.65rem] tracking-[0.3em] text-muted">
            {site.footer.left.slice(site.shortName.length).trim()}
          </span>
        </div>
        <p className="flex items-center gap-2 text-sm text-muted">
          <span className="font-display font-bold text-fg">{site.footer.right.strong}</span>
          <span>{site.footer.right.rest}</span>
        </p>
      </Container>
    </footer>
  );
}
