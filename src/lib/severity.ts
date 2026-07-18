import type { Severity } from "@/lib/secrets-data";

export const severityStyles: Record<Severity, string> = {
  critical: "border-signal-amber/35 bg-signal-amber/10 text-signal-amber",
  high: "border-signal-amber/25 bg-signal-amber/[0.06] text-signal-amber",
  medium: "border-signal-mint/30 bg-signal-mint/10 text-signal-mint",
};

export const severityLabel: Record<Severity, string> = {
  critical: "Critical",
  high: "High",
  medium: "Medium",
};

/** true = filled square (critical), false = outline square (high/medium) */
export const severityFilled: Record<Severity, boolean> = {
  critical: true,
  high: false,
  medium: false,
};
