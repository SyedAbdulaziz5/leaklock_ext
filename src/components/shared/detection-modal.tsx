"use client";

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

  return (
    <div
      role={interactive ? "alertdialog" : undefined}
      aria-hidden={!interactive}
      className={cn(
        "w-full max-w-md overflow-hidden rounded-xl border border-border bg-card shadow-2xl shadow-black/50",
        className,
      )}
    >
      <div className="flex items-center gap-3 border-b border-border px-5 py-4">
        <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-danger/10">
          <ShieldAlert className="size-[18px] text-danger" strokeWidth={2.5} />
        </div>
        <div>
          <h3 className="text-sm font-semibold text-foreground">
            Sensitive Data Detected
          </h3>
          <p className="text-xs text-muted-foreground">
            Paste blocked —{" "}
            <span className="font-medium text-danger">
              {count} secret{count !== 1 ? "s" : ""}
            </span>{" "}
            found in clipboard.
          </p>
        </div>
      </div>

      <div className="px-5 py-4">
        <p className="mb-2 font-mono text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
          Detected
        </p>
        <div className="mb-4 flex flex-wrap gap-1.5">
          {types.map((t) => (
            <span
              key={t.label}
              className={cn(
                "rounded-md border px-2 py-0.5 text-[11px] font-medium",
                severityStyles[t.severity],
              )}
            >
              {t.label}
            </span>
          ))}
        </div>

        <p className="mb-2 font-mono text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
          Preview
        </p>
        <div className="max-h-24 overflow-y-auto rounded-lg border border-border bg-background/60 px-3 py-2.5 font-mono text-[11px] leading-relaxed text-muted-foreground [word-break:break-all] whitespace-pre-wrap">
          {preview}
        </div>
      </div>

      <div className="grid grid-cols-3 gap-2 border-t border-border px-5 py-3.5">
        <Button
          variant="outline"
          size="sm"
          className={cn(
            "border-danger/30 bg-danger/10 px-1.5 text-danger hover:bg-danger/20",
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
          className={cn("px-1.5", !interactive && "pointer-events-none")}
          tabIndex={interactive ? 0 : -1}
          onClick={onTrust}
        >
          Trust Site
        </Button>
        <Button
          size="sm"
          className={cn(
            "bg-brand px-1.5 text-brand-foreground hover:bg-brand/85",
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
