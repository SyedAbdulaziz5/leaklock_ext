import { cn } from "@/lib/utils";

export function Logo({ className, ink = false }: { className?: string; ink?: boolean }) {
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <span
        className={cn(
          "flex size-[26px] items-center justify-center rounded-[7px]",
          ink
            ? "bg-brand text-brand-foreground"
            : "bg-ink text-ink-foreground shadow-[inset_0_1px_0_rgb(255_255_255/0.08)]",
        )}
      >
        <svg
          width="13"
          height="13"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
          <path d="M9 12l2 2 4-4" />
        </svg>
      </span>
      <span
        className={cn(
          "text-[14px] font-semibold tracking-[-0.022em]",
          ink ? "text-ink-foreground" : "text-foreground",
        )}
      >
        LeakLock
      </span>
    </span>
  );
}
