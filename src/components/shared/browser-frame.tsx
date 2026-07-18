import { Lock } from "lucide-react";
import { cn } from "@/lib/utils";

export function BrowserFrame({
  url,
  className,
  children,
  variant = "ink",
}: {
  url: string;
  className?: string;
  children: React.ReactNode;
  variant?: "ink" | "paper";
}) {
  const isInk = variant === "ink";

  return (
    <div
      className={cn(
        "overflow-hidden rounded-[12px]",
        isInk ? "surface-ink text-ink-foreground" : "surface text-foreground",
        className,
      )}
    >
      <div
        className={cn(
          "flex h-10 items-center gap-3 border-b px-3",
          isInk ? "border-ink-border/90 bg-ink-elevated" : "border-border bg-muted/60",
        )}
      >
        <div className="flex shrink-0 items-center gap-1.5 pl-0.5" aria-hidden>
          <span className="size-[10px] rounded-full bg-[#ff5f57] shadow-[inset_0_-0.5px_0.5px_rgb(0_0_0/0.25)]" />
          <span className="size-[10px] rounded-full bg-[#febc2e] shadow-[inset_0_-0.5px_0.5px_rgb(0_0_0/0.2)]" />
          <span className="size-[10px] rounded-full bg-[#28c840] shadow-[inset_0_-0.5px_0.5px_rgb(0_0_0/0.2)]" />
        </div>
        <div
          className={cn(
            "flex min-w-0 flex-1 items-center justify-center gap-1.5 rounded-[6px] px-2.5 py-[5px] font-mono text-[11px] leading-none tracking-[-0.01em]",
            isInk ? "bg-ink/80 text-ink-muted" : "bg-background text-muted-foreground",
          )}
        >
          <Lock
            className={cn(
              "size-2.5 shrink-0 opacity-55",
              isInk ? "text-ink-muted" : "text-muted-foreground",
            )}
            strokeWidth={2.5}
            aria-hidden
          />
          <span className="truncate">{url}</span>
        </div>
        <div className="w-[42px] shrink-0" aria-hidden />
      </div>
      {children}
    </div>
  );
}
