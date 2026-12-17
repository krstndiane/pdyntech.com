type EyebrowProps = {
  children: string;
  trailing?: boolean;
  className?: string;
};

export function Eyebrow({ children, trailing = false, className = "" }: EyebrowProps) {
  const rule = <span aria-hidden className="h-0.5 w-10 shrink-0 bg-accent" />;

  return (
    <p className={`flex items-center gap-4 font-mono text-sm uppercase tracking-eyebrow text-fg ${className}`}>
      {trailing ? <>{children}{rule}</> : <>{rule}{children}</>}
    </p>
  );
}
