import type { Headline as HeadlineCopy } from "@/content/site";

type HeadlineProps = HeadlineCopy & {
  className?: string;
  accentOnNewLine?: boolean;
  breakLeadBeforeLastWord?: boolean;
  size?: "default" | "home";
};

export function Headline({
  lead,
  accent,
  className = "",
  accentOnNewLine = false,
  breakLeadBeforeLastWord = false,
  size = "default",
}: HeadlineProps) {
  const lastSpace = lead.lastIndexOf(" ");
  const sizeClass = size === "home"
    ? "text-[clamp(1.7rem,4vw,3.25rem)]"
    : "text-[clamp(2.25rem,5.5vw,4.5rem)]";

  return (
    <h1 className={`font-display ${sizeClass} leading-[1.04] font-extrabold tracking-[-0.055em] text-fg ${className}`}>
      {breakLeadBeforeLastWord && lastSpace > 0 ? (
        <>
          <span className="lg:block">{lead.slice(0, lastSpace)}</span>{" "}
          <span className="lg:block">
            {lead.slice(lastSpace + 1)} <span className="text-accent">{accent}</span>
          </span>
        </>
      ) : (
        <>
          {lead} <span className={accentOnNewLine ? "block text-accent" : "text-accent"}>{accent}</span>
        </>
      )}
    </h1>
  );
}
