import { cn } from "@/lib/utils";

export function CodePanel({
  title,
  badge,
  className,
  children,
}: {
  title: string;
  badge?: React.ReactNode;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={cn("overflow-hidden rounded-md border border-ink-line bg-ink-bg-raised", className)}>
      <div className="flex h-10 items-center justify-between border-b border-ink-line bg-ink-bg px-3.5">
        <span className="font-mono text-[11px] tracking-[-0.01em] text-ink-paper-soft">{title}</span>
        {badge}
      </div>
      <pre className="scrollbar-ink overflow-x-auto px-4 py-4 font-mono text-[12px] leading-[1.7] text-ink-paper sm:px-4 sm:py-5 sm:text-[12.5px]">
        <code>{children}</code>
      </pre>
    </div>
  );
}
