"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";
import { severityStyles } from "@/lib/severity";
import type { Severity } from "@/lib/secrets-data";
import { Button } from "@/components/ui/button";

export interface DetectionType {
  label: string;
  severity: Severity;
}

export function DetectionModal({
  types,
  preview,
  secretCount,
  onAllow,
  onTrust,
  onMask,
  interactive = false,
  className,
}: {
  types: DetectionType[];
  preview: React.ReactNode;
  secretCount?: number;
  onAllow?: () => void;
  onTrust?: () => void;
  onMask?: () => void;
  interactive?: boolean;
  className?: string;
}) {
  const count = secretCount ?? types.length;
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!interactive) return;
    const primary = rootRef.current?.querySelector<HTMLElement>("[data-primary-action]");
    primary?.focus();
  }, [interactive]);

  return (
    <div
      ref={rootRef}
      role={interactive ? "alertdialog" : undefined}
      aria-modal={interactive || undefined}
      aria-labelledby={interactive ? "ll-modal-title" : undefined}
      aria-describedby={interactive ? "ll-modal-desc" : undefined}
      aria-hidden={!interactive || undefined}
      className={cn(
        "w-full max-w-[22rem] overflow-hidden rounded-md border border-ink-line border-l-4 border-l-signal-amber bg-ink-bg-raised text-ink-paper",
        className,
      )}
    >
      <div className="flex items-start gap-3 border-b border-ink-line px-4 py-3.5">
        <div className="min-w-0 pt-px">
          <h3
            id="ll-modal-title"
            className="font-display text-[14px] leading-tight font-semibold tracking-[-0.01em]"
          >
            Sensitive data detected
          </h3>
          <p id="ll-modal-desc" className="mt-1 text-[12px] leading-[1.45] text-ink-paper-soft">
            Paste blocked —{" "}
            <span className="font-mono font-semibold text-signal-amber">
              {count} secret{count !== 1 ? "s" : ""}
            </span>{" "}
            in clipboard.
          </p>
        </div>
      </div>

      <div className="px-4 py-3.5">
        <p className="eyebrow mb-1.5 text-[10px] text-ink-paper-soft/70">Detected</p>
        <div className="mb-3.5 flex flex-wrap gap-1.5">
          {types.map((t) => (
            <span
              key={t.label}
              className={cn(
                "rounded-sm border px-1.5 py-[3px] font-mono text-[11px] leading-none",
                severityStyles[t.severity],
              )}
            >
              {t.label}
            </span>
          ))}
        </div>

        <p className="eyebrow mb-1.5 text-[10px] text-ink-paper-soft/70">Preview</p>
        <div className="scrollbar-ink max-h-[5.25rem] overflow-y-auto rounded-sm border border-ink-line bg-ink-bg px-2.5 py-2 font-mono text-[11px] leading-[1.55] text-ink-paper-soft [word-break:break-all] whitespace-pre-wrap">
          {preview}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-1.5 border-t border-ink-line bg-ink-bg/60 px-3.5 py-3">
        <Button
          variant="secondary-ink"
          size="sm"
          className={cn("h-[30px] px-1 text-[10.5px] normal-case", !interactive && "pointer-events-none")}
          tabIndex={interactive ? 0 : -1}
          onClick={onAllow}
        >
          Allow Once
        </Button>
        <Button
          variant="secondary-ink"
          size="sm"
          className={cn("h-[30px] px-1 text-[10.5px] normal-case", !interactive && "pointer-events-none")}
          tabIndex={interactive ? 0 : -1}
          onClick={onTrust}
        >
          Trust Session
        </Button>
        <Button
          variant="primary"
          size="sm"
          data-primary-action=""
          className={cn("h-[30px] px-1 text-[10.5px] normal-case", !interactive && "pointer-events-none")}
          tabIndex={interactive ? 0 : -1}
          onClick={onMask}
        >
          Mask &amp; Paste
        </Button>
      </div>
    </div>
  );
}
