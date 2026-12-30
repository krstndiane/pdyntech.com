import type { Headline as HeadlineCopy } from "@/content/site";

const sizes = {
  home: "text-[clamp(1.125rem,5.7vw,3.75rem)] lg:text-[clamp(2.125rem,3.7vw,3.375rem)]",
  default: "text-[clamp(2.25rem,5vw,4.5rem)]",
  about: "text-[clamp(1.625rem,7.65vw,2.25rem)] sm:text-[clamp(2.25rem,4.8vw,3.875rem)]",
  recognition: "text-[clamp(2.75rem,6.5vw,5.5rem)]",
};

type HeadlineProps = HeadlineCopy & { size?: keyof typeof sizes };

export function Headline({ lead, accent, size = "default" }: HeadlineProps) {
  const classes = `mt-5 font-display ${sizes[size]} leading-[1.07] font-extrabold tracking-[-0.03em] text-fg`;
  if (size === "home") {
    // Keep both lines in the same text block for the first paint.
    const split = lead.lastIndexOf(" ");
    return (
      <h1 tabIndex={-1} className={classes}>
        <span data-rise>{lead.slice(0, split)}</span><br />
        <span data-rise>{lead.slice(split + 1)} <span className="text-accent">{accent}</span></span>
      </h1>
    );
  }
  return (
    <h2 tabIndex={-1} className={classes}>
      {lead}<br />
      <span className="inline-block text-accent" data-beat data-accent>{accent}</span>
    </h2>
  );
}
