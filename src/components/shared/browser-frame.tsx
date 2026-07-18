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
        "overflow-hidden rounded-md border",
        isInk
          ? "border-ink-line bg-ink-bg text-ink-paper"
          : "border-paper-line bg-paper-bg-raised text-paper-ink",
        className,
      )}
    >
      <div
        className={cn(
          "flex h-9 items-center gap-3 border-b px-3",
          isInk ? "border-ink-line bg-ink-bg-raised" : "border-paper-line bg-paper-bg",
        )}
      >
        <div className="flex shrink-0 items-center gap-1.5 pl-0.5 opacity-60" aria-hidden>
          <span className="size-[9px] rounded-full bg-[#ff5f57]" />
          <span className="size-[9px] rounded-full bg-[#febc2e]" />
          <span className="size-[9px] rounded-full bg-[#28c840]" />
        </div>
        <div
          className={cn(
            "flex min-w-0 flex-1 items-center justify-center gap-1.5 rounded-sm px-2.5 py-1 font-mono text-[11px] leading-none tracking-[-0.01em]",
            isInk ? "bg-ink-bg text-ink-paper-soft" : "bg-paper-bg text-paper-ink-soft",
          )}
        >
          <Lock className="size-2.5 shrink-0 opacity-55" strokeWidth={2.5} aria-hidden />
          <span className="truncate">{url}</span>
        </div>
        <div className="w-[42px] shrink-0" aria-hidden />
      </div>
      {children}
    </div>
  );
}
