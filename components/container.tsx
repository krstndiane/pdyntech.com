import type { HTMLAttributes } from "react";

type ContainerProps = HTMLAttributes<HTMLDivElement> & { wide?: boolean };

export function Container({ className = "", wide = false, ...props }: ContainerProps) {
  return (
    <div
      className={`mx-auto w-full px-6 ${wide ? "max-w-[83rem]" : "max-w-6xl"} ${className}`}
      {...props}
    />
  );
}
