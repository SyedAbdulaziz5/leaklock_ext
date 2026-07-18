import type { Severity } from "@/lib/secrets-data";

export const severityStyles: Record<Severity, string> = {
  critical: "border-danger/30 bg-danger/10 text-danger",
  high: "border-amber-500/30 bg-amber-500/10 text-amber-500",
  medium: "border-brand/30 bg-brand/10 text-brand",
};

export const severityLabel: Record<Severity, string> = {
  critical: "Critical",
  high: "High",
  medium: "Medium",
};
