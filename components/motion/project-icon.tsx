import type { ProjectIcon as IconName } from "@/content/projects";

// Thin line icons for the showcase cards (BRAND.md §5): sun, route, chat, sailboat.
// Local to motion so the showcase doesn't reach into feat/pages components.

const paths: Record<IconName, React.ReactNode> = {
  sun: (
    <>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8" />
    </>
  ),
  route: (
    <>
      <circle cx="5.5" cy="18.5" r="2" />
      <circle cx="18.5" cy="5.5" r="2" />
      <path d="M7.5 18.5h7a3.5 3.5 0 0 0 0-7h-5a3.5 3.5 0 0 1 0-7h7" />
    </>
  ),
  chat: (
    <>
      <path d="M20.5 11.5a8 8 0 0 1-11.7 7.1L3.5 20l1.4-4.6A8 8 0 1 1 20.5 11.5Z" />
      <path d="M12.5 14.6s-3-1.8-3-3.7a1.5 1.5 0 0 1 3-.4 1.5 1.5 0 0 1 3 .4c0 1.9-3 3.7-3 3.7Z" />
    </>
  ),
  sailboat: (
    <>
      <path d="M11 3v13M11 3 4.5 15H11M13 6.5l5.5 8.5H13" />
      <path d="M3 18h18l-2 2.5H5Z" />
    </>
  ),
};

export function ProjectIcon({ icon, className }: { icon: IconName; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.5}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {paths[icon]}
    </svg>
  );
}
