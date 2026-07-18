import type { Severity } from "@/lib/secrets-data";

export const severityStyles: Record<Severity, string> = {
  critical: "border-danger/18 bg-danger/[0.07] text-danger",
  high: "border-warning/22 bg-warning/[0.09] text-warning",
  medium: "border-emerald/22 bg-emerald/[0.09] text-emerald",
};

export const severityLabel: Record<Severity, string> = {
  critical: "Critical",
  high: "High",
  medium: "Medium",
};
