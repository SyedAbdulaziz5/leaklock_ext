import { cn } from "@/lib/utils";

export function RedactionMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 28 14"
      className={cn("shrink-0", className)}
      aria-hidden="true"
    >
      <rect x="0" y="4" width="9" height="6" fill="currentColor" />
      <rect x="11.5" y="4" width="5" height="6" className="fill-signal-mint" />
      <rect x="19" y="4" width="9" height="6" fill="currentColor" />
    </svg>
  );
}

export function Logo({ className, ink = false }: { className?: string; ink?: boolean }) {
  return (
    <span className={cn("inline-flex items-center gap-2.5", className)}>
      <RedactionMark className={ink ? "text-ink-paper" : "text-paper-ink"} />
      <span
        className={cn(
          "font-display text-[15px] font-semibold tracking-[-0.01em]",
          ink ? "text-ink-paper" : "text-paper-ink",
        )}
      >
        LeakLock
      </span>
    </span>
  );
}
