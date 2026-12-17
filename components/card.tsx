import type { HTMLAttributes } from "react";

type CardProps = HTMLAttributes<HTMLDivElement> & { featured?: boolean };

export function Card({ featured = false, className = "", ...props }: CardProps) {
  return (
    <div
      className={`rounded-card border bg-surface motion-safe:transition motion-safe:duration-300 motion-safe:ease-pdyn motion-safe:hover:-translate-y-0.5 ${featured ? "border-accent shadow-featured motion-safe:hover:border-accent-hover" : "border-line motion-safe:hover:border-line-strong"} ${className}`}
      {...props}
    />
  );
}
