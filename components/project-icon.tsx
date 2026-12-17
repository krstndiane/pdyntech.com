import type { ProjectIcon as ProjectIconName } from "@/content/projects";

type ProjectIconProps = { name: ProjectIconName; className?: string };

export function ProjectIcon({ name, className = "h-12 w-12" }: ProjectIconProps) {
  const shared = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.5,
    strokeLinecap: "square" as const,
    strokeLinejoin: "miter" as const,
    "aria-hidden": true,
    focusable: false,
  };

  return (
    <svg viewBox="0 0 48 48" className={className} {...shared}>
      {name === "sun" ? (
        <>
          <circle cx="24" cy="24" r="8" />
          <path d="M24 3v7M24 38v7M3 24h7M38 24h7M9.2 9.2l5 5M33.8 33.8l5 5m0-29.6-5 5m-19.6 19.6-5 5" />
        </>
      ) : null}
      {name === "route" ? (
        <>
          <path d="M4 33h9v9H4zM35 6h9v9h-9z" />
          <path d="M8.5 29V18a8 8 0 0 1 8-8H31M17 37h14a8 8 0 0 0 8-8V19" />
        </>
      ) : null}
      {name === "chat" ? <path d="M5 7h38v26H20l-9 9v-9H5z" /> : null}
      {name === "sailboat" ? (
        <path d="M10 3Q18 19 10 33Q21 29 30 31Q28 11 10 3ZM24 11Q32 21 33 32Q37 30 40 31Q36 18 24 11ZM3 37L45 34L38 43Q36 45 32 43T24 43T16 43T8 43Z" />
      ) : null}
    </svg>
  );
}
