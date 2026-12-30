import Link from "next/link";
import type { MouseEventHandler, ReactNode } from "react";

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
  external?: boolean;
  pill?: boolean;
  arrow?: "→" | "↗";
  className?: string;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
};

export function Button({
  href,
  children,
  variant = "primary",
  external = false,
  pill = false,
  arrow,
  className = "",
  onClick,
}: ButtonProps) {
  const variantClass =
    variant === "primary"
      ? "bg-accent text-on-accent hover:bg-accent-hover"
      : "border border-fg bg-transparent text-fg hover:bg-fg/10";

  const shape = pill
    ? "min-h-10 rounded-full px-5 py-2 text-sm lg:px-6 lg:text-base"
    : "min-h-11 rounded-button px-2.5 py-2.5 text-[clamp(0.75rem,3.45vw,0.875rem)] sm:min-h-13 sm:px-8 sm:text-lg";

  // Links inside the site go through the router: a full page load would cut the
  // sound and restart the background.
  const Tag = href.startsWith("/") && !external ? Link : "a";

  return (
    <Tag
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      onClick={onClick}
      className={`inline-flex items-center justify-center gap-2 font-sans font-semibold ${shape} transition-colors duration-200 ease-pdyn focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent motion-reduce:transition-none ${variantClass} ${className}`}
    >
      {children}
      {arrow ? <span aria-hidden>{arrow}</span> : null}
    </Tag>
  );
}
