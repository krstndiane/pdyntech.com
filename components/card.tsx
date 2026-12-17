import type { HTMLAttributes } from "react";

type CardProps = HTMLAttributes<HTMLDivElement> & { featured?: boolean };

export function Card({ featured = false, className = "", ...props }: CardProps) {
  return (
    <div
      className={`rounded-card border border-line bg-surface p-6 transition duration-300 ease-pdyn hover:-translate-y-0.5 hover:border-line-strong motion-reduce:transform-none motion-reduce:transition-none ${featured ? "border-accent shadow-featured" : ""} ${className}`}
      {...props}
    />
  );
}
