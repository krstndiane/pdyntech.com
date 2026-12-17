import type { HTMLAttributes } from "react";

type ContainerProps = HTMLAttributes<HTMLDivElement> & {
  width?: "default" | "wide";
  padding?: "default" | "compact";
};

export function Container({ className = "", width = "default", padding = "default", ...props }: ContainerProps) {
  const maxWidth = width === "wide" ? "max-w-7xl" : "max-w-6xl";
  const horizontalPadding = padding === "compact" ? "px-4 md:px-6" : "px-6";

  return (
    <div className={`mx-auto w-full ${maxWidth} ${horizontalPadding} ${className}`} {...props} />
  );
}
