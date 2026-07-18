"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check, Copy } from "lucide-react";
import { cn } from "@/lib/utils";
import type { PlaygroundScenario } from "@/lib/playground-data";
import { easeOutFast } from "@/lib/motion";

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
        "group flex w-full cursor-pointer items-center justify-between gap-3 rounded-[9px] border px-3 py-2.5 text-left transition-[color,background-color,border-color] duration-150 focus-visible:ring-2 focus-visible:ring-brand/35 focus-visible:outline-none active:scale-[0.995]",
        copied
          ? "border-emerald/30 bg-emerald/[0.09]"
          : quiet
            ? "border-transparent bg-white/[0.02] hover:border-ink-border/80 hover:bg-ink-elevated/80"
            : "border-ink-border/80 bg-ink-elevated/90 hover:border-[#323642] hover:bg-[#181c26]",
      )}
    >
      <div className="min-w-0">
        <p className="text-[13px] font-medium tracking-[-0.012em] text-ink-foreground">
          {scenario.label}
        </p>
        <p className="mt-0.5 truncate font-mono text-[10.5px] text-ink-muted">
          {scenario.filename}
        </p>
      </div>
      <span
        className={cn(
          "flex h-[26px] shrink-0 items-center gap-1 rounded-[6px] px-2 text-[11px] font-medium transition-colors duration-150",
          copied
            ? "bg-emerald text-emerald-foreground"
            : "bg-ink/70 text-ink-muted group-hover:text-ink-foreground/90",
        )}
      >
        <AnimatePresence mode="popLayout" initial={false}>
          {copied ? (
            <motion.span
              key="check"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={easeOutFast}
              className="flex items-center gap-1"
            >
              <Check className="size-3" strokeWidth={2.5} />
              Copied
            </motion.span>
          ) : (
            <motion.span
              key="copy"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={easeOutFast}
              className="flex items-center gap-1"
            >
              <Copy className="size-3" strokeWidth={2.25} />
              Copy
            </motion.span>
          )}
        </AnimatePresence>
      </span>
    </button>
  );
}
