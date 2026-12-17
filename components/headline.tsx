import type { Headline as HeadlineCopy } from "@/content/site";

const sizes = {
  home: "text-[clamp(1.125rem,5.7vw,3.75rem)] lg:text-[clamp(2.25rem,4vw,3.625rem)]",
  default: "text-[clamp(2.25rem,5vw,4.5rem)]",
  projects: "text-[clamp(1.625rem,7.3vw,2.25rem)] sm:text-[clamp(2.25rem,4.6vw,3.5rem)]",
  about: "text-[clamp(1.625rem,7.65vw,2.25rem)] sm:text-[clamp(2.25rem,4.8vw,3.875rem)]",
  recognition: "text-[clamp(2.75rem,6.5vw,5.5rem)]",
};

type HeadlineProps = HeadlineCopy & { size?: keyof typeof sizes };

export function Headline({ lead, accent, size = "default" }: HeadlineProps) {
  // The Home line break falls one word before the color changes.
  const split = size === "home" ? lead.lastIndexOf(" ") : lead.length;

  const Tag = size === "home" ? "h1" : "h2";
  return (
    <Tag tabIndex={-1} id={size === "projects" ? "projects-title" : undefined} className={`mt-5 font-display ${sizes[size]} leading-[1.07] font-extrabold tracking-[-0.03em] text-fg`}>
      <span className="block" data-rise={size === "home" || undefined}>{lead.slice(0, split)}</span>{" "}
      <span className="block" data-rise={size === "home" || undefined}>
        {lead.slice(split).trimStart()}{size === "home" && " "}
        <span className="text-accent" data-accent>{accent}</span>
      </span>
    </Tag>
  );
}
