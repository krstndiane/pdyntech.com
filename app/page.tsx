import { IntroScreen } from "@/components/motion";
import { pages } from "@/content/site";

// Placeholder — replaced by feat/pages (Codex). See docs/reference mockup p.1.
export default function Home() {
  const { eyebrow, headline, sub } = pages.home;

  return (
    <main className="bg-hero relative isolate flex flex-1 items-center">
      <IntroScreen />
      <div className="mx-auto w-full max-w-6xl px-6 py-24">
        <p className="flex items-center gap-4 font-mono text-sm tracking-eyebrow text-fg">
          <span aria-hidden className="h-0.5 w-10 bg-accent" /> {eyebrow}
        </p>
        <h1 className="mt-6 max-w-4xl font-display text-4xl leading-[1.05] font-bold md:text-7xl">
          {headline.lead} <span className="text-accent">{headline.accent}</span>
        </h1>
        <p className="mt-6 max-w-xl text-lg text-muted">{sub}</p>
      </div>
    </main>
  );
}
