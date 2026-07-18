"use client";

import { useEffect, useRef } from "react";
import { ShieldAlert } from "lucide-react";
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
        "w-full max-w-[21.5rem] overflow-hidden rounded-[12px] border border-[#e2e2dc] bg-[#fcfcfa] text-[#18181b]",
        "shadow-[inset_0_1px_0_rgb(255_255_255/0.85),0_1px_2px_rgb(0_0_0/0.04),0_16px_40px_-12px_rgb(0_0_0/0.38)]",
        className,
      )}
    >
      <div className="flex items-start gap-3 border-b border-[#e2e2dc] px-4 py-3.5">
        <div className="mt-px flex size-8 shrink-0 items-center justify-center rounded-[8px] bg-danger/[0.09]">
          <ShieldAlert className="size-4 text-danger" strokeWidth={2.25} />
        </div>
        <div className="min-w-0 pt-px">
          <h3
            id="ll-modal-title"
            className="text-[14px] font-semibold leading-tight tracking-[-0.018em]"
          >
            Sensitive data detected
          </h3>
          <p id="ll-modal-desc" className="mt-1 text-[12px] leading-[1.45] text-[#5c5c66]">
            Paste blocked —{" "}
            <span className="font-semibold text-danger">
              {count} secret{count !== 1 ? "s" : ""}
            </span>{" "}
            in clipboard.
          </p>
        </div>
      </div>

      <div className="px-4 py-3.5">
        <p className="mb-1.5 font-mono text-[10px] font-medium tracking-[0.1em] text-[#a1a1aa] uppercase">
          Detected
        </p>
        <div className="mb-3.5 flex flex-wrap gap-1.5">
          {types.map((t) => (
            <span
              key={t.label}
              className={cn(
                "rounded-[6px] border px-1.5 py-[3px] text-[11px] font-medium leading-none",
                severityStyles[t.severity],
              )}
            >
              {t.label}
            </span>
          ))}
        </div>

        <p className="mb-1.5 font-mono text-[10px] font-medium tracking-[0.1em] text-[#a1a1aa] uppercase">
          Preview
        </p>
        <div className="scrollbar-ink max-h-[5.25rem] overflow-y-auto rounded-[8px] border border-[#e2e2dc] bg-[#f5f5f2] px-2.5 py-2 font-mono text-[11px] leading-[1.55] text-[#3f3f46] [word-break:break-all] whitespace-pre-wrap">
          {preview}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-1.5 border-t border-[#e2e2dc] bg-[#f5f5f2]/80 px-3.5 py-3">
        <Button
          variant="outline"
          size="sm"
          className={cn(
            "h-[30px] border-danger/20 bg-danger/[0.04] px-1 text-[11.5px] text-danger hover:bg-danger/[0.08]",
            !interactive && "pointer-events-none",
          )}
          tabIndex={interactive ? 0 : -1}
          onClick={onAllow}
        >
          Allow Once
        </Button>
        <Button
          variant="outline"
          size="sm"
          className={cn(
            "h-[30px] border-[#e2e2dc] bg-[#fcfcfa] px-1 text-[11.5px] text-[#3f3f46] hover:bg-[#f5f5f2]",
            !interactive && "pointer-events-none",
          )}
          tabIndex={interactive ? 0 : -1}
          onClick={onTrust}
        >
          Trust Site
        </Button>
        <Button
          size="sm"
          data-primary-action=""
          className={cn(
            "btn-elevated h-[30px] bg-brand px-1 text-[11.5px] text-brand-foreground hover:bg-brand/92",
            !interactive && "pointer-events-none",
          )}
          tabIndex={interactive ? 0 : -1}
          onClick={onMask}
        >
          Mask &amp; Paste
        </Button>
      </div>
    </div>
  );
}
