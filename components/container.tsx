import type { HTMLAttributes } from "react";

type ContainerProps = HTMLAttributes<HTMLDivElement> & { wide?: boolean };

export function Container({ className = "", wide = false, ...props }: ContainerProps) {
  return (
    <div
      className={`mx-auto w-full px-6 sm:px-8 lg:px-10 ${wide ? "max-w-[80rem]" : "max-w-6xl"} ${className}`}
      {...props}
    />
  );
}
