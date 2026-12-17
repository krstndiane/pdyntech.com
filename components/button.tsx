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
    : "min-h-11 rounded-button px-3 py-2.5 text-sm sm:min-h-13 sm:px-8 sm:text-lg";

  return (
    <Link
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      onClick={onClick}
      className={`inline-flex items-center justify-center gap-2 font-sans font-semibold ${shape} transition-colors duration-200 ease-pdyn focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent motion-reduce:transition-none ${variantClass} ${className}`}
    >
      {children}
      {arrow ? <span aria-hidden>{arrow}</span> : null}
    </Link>
  );
}
