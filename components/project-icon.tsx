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
      {name === "route" ? <path d="M8 36h14a8 8 0 0 0 8-8V15a5 5 0 0 1 5-5h5m-7-5 7 5-7 5M8 36v-8m0 8h8M8 36l6 6M40 10h-5a5 5 0 0 0-5 5v13a8 8 0 0 1-8 8" /> : null}
      {name === "chat" ? <path d="M7 9h34v24H22l-10 9v-9H7z" /> : null}
      {name === "sailboat" ? (
        <>
          <path d="M22 7v27L8 29zM25 12l15 17H25zM4 36h40l-5 5H9zM10 44c4-3 7 3 11 0s7 3 11 0 7 3 11 0" />
        </>
      ) : null}
    </svg>
  );
}
