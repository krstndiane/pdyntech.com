import Link from "next/link";
import type { MouseEventHandler, ReactNode } from "react";

type ButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary";
  external?: boolean;
  arrow?: "→" | "↗";
  className?: string;
  onClick?: MouseEventHandler<HTMLAnchorElement>;
};

export function Button({
  href,
  children,
  variant = "primary",
  external = false,
  arrow,
  className = "",
  onClick,
}: ButtonProps) {
  const variantClass =
    variant === "primary"
      ? "bg-accent text-on-accent hover:bg-accent-hover"
      : "border border-line-strong bg-transparent text-fg hover:border-fg";

  return (
    <Link
      href={href}
      target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}
      onClick={onClick}
      className={`inline-flex min-h-12 items-center justify-center gap-2 rounded-button px-6 py-3 font-sans text-base font-semibold transition-colors duration-200 ease-pdyn focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent motion-reduce:transition-none ${variantClass} ${className}`}
    >
      {children}
      {arrow ? <span aria-hidden>{arrow}</span> : null}
    </Link>
  );
}
