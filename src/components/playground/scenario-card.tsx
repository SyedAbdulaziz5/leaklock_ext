"use client";

import { Check, Copy } from "lucide-react";
import { cn } from "@/lib/utils";
import type { PlaygroundScenario } from "@/lib/playground-data";

export function ScenarioCard({
  scenario,
  copied,
  onCopy,
  index = 0,
}: {
  scenario: PlaygroundScenario;
  copied: boolean;
  onCopy: () => void;
  index?: number;
}) {
  const quiet = index % 2 === 1;

  return (
    <button
      type="button"
      onClick={onCopy}
      className={cn(
        "group flex w-full cursor-pointer items-center justify-between gap-3 rounded-sm border px-3 py-2.5 text-left transition-colors duration-150",
        copied
          ? "border-signal-mint/35 bg-signal-mint/[0.08]"
          : quiet
            ? "border-transparent bg-white/[0.02] hover:border-ink-line"
            : "border-ink-line bg-ink-bg hover:border-ink-paper-soft/40",
      )}
    >
      <div className="min-w-0">
        <p className="text-[13px] font-medium tracking-[-0.01em] text-ink-paper">
          {scenario.label}
        </p>
        <p className="mt-0.5 truncate font-mono text-[10.5px] text-ink-paper-soft">
          {scenario.filename}
        </p>
      </div>
      <span
        className={cn(
          "flex h-[26px] shrink-0 items-center gap-1 rounded-sm px-2 font-mono text-[11px] font-medium uppercase transition-colors duration-150",
          copied
            ? "bg-signal-mint text-ink-bg"
            : "bg-ink-bg-raised text-ink-paper-soft group-hover:text-ink-paper",
        )}
      >
        {copied ? (
          <>
            <Check className="size-3" strokeWidth={2.5} />
            Copied
          </>
        ) : (
          <>
            <Copy className="size-3" strokeWidth={2.25} />
            Copy
          </>
        )}
      </span>
    </button>
  );
}
