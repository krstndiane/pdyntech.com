import Image from "next/image";
import type { Project } from "@/content/projects";

// The product's own original app logo (`project.logo`, Dia's file), on a
// `rounded-mark` tile. Decorative: the product name is always next to it.

export function ProjectLogo({
  project,
  size,
  className = "",
}: {
  project: Pick<Project, "logo" | "featured">;
  /** Rendered size in px; also the image's intrinsic size hint. */
  size: number;
  className?: string;
}) {
  return (
    <Image
      src={project.logo}
      alt=""
      width={size}
      height={size}
      draggable={false}
      // Sailo's artwork is dark ink on transparent; give it a light tile, as
      // the page's lineup grid does.
      className={`shrink-0 rounded-mark object-contain ${project.featured ? "bg-fg p-1" : ""} ${className}`}
      style={{ width: size, height: size }}
    />
  );
}
