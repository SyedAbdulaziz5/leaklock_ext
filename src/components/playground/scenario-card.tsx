"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check, Copy } from "lucide-react";
import { cn } from "@/lib/utils";
import type { PlaygroundScenario } from "@/lib/playground-data";

export function ScenarioCard({
  scenario,
  copied,
  onCopy,
}: {
  scenario: PlaygroundScenario;
  copied: boolean;
  onCopy: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onCopy}
      className={cn(
        "group flex w-full items-center justify-between gap-3 rounded-lg border px-4 py-3 text-left transition-colors",
        copied
          ? "border-brand/40 bg-brand/10"
          : "border-border bg-card hover:border-foreground/20 hover:bg-muted/40",
      )}
    >
      <div className="min-w-0">
        <p className="text-sm font-medium text-foreground">{scenario.label}</p>
        <p className="truncate font-mono text-xs text-muted-foreground">
          {scenario.filename}
        </p>
      </div>
      <span
        className={cn(
          "flex shrink-0 items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium transition-colors",
          copied
            ? "bg-brand text-brand-foreground"
            : "bg-muted text-muted-foreground group-hover:text-foreground",
        )}
      >
        <AnimatePresence mode="popLayout" initial={false}>
          {copied ? (
            <motion.span
              key="check"
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.6 }}
              transition={{ duration: 0.15 }}
              className="flex items-center gap-1.5"
            >
              <Check className="size-3.5" />
              Copied
            </motion.span>
          ) : (
            <motion.span
              key="copy"
              initial={{ opacity: 0, scale: 0.6 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.6 }}
              transition={{ duration: 0.15 }}
              className="flex items-center gap-1.5"
            >
              <Copy className="size-3.5" />
              Copy
            </motion.span>
          )}
        </AnimatePresence>
      </span>
    </button>
  );
}
