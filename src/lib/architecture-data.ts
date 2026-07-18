import { CheckCircle2, Layers, ScanLine, Zap, type LucideIcon } from "lucide-react";

export interface ArchitectureStep {
  step: string;
  icon: LucideIcon;
  title: string;
  description: string;
}

export const architectureSteps: ArchitectureStep[] = [
  {
    step: "01",
    icon: ScanLine,
    title: "Safe interception",
    description:
      "The content script attaches at document_start on every tab and listens for paste events — no icon click, no permission prompt, no delay.",
  },
  {
    step: "02",
    icon: Zap,
    title: "Fast pattern detection",
    description:
      "A literal pre-filter checks for short signal strings (like \"AKIA\" or \"sk-proj-\") before any regex engine runs, so plain text exits in microseconds.",
  },
  {
    step: "03",
    icon: CheckCircle2,
    title: "Validation",
    description:
      "Only bounded, ReDoS-safe patterns confirm a real match — every regex has a hard length ceiling, so even a 10MB paste can't freeze the tab.",
  },
  {
    step: "04",
    icon: Layers,
    title: "Shadow DOM UI",
    description:
      "The warning modal renders inside a closed Shadow DOM, isolated from the host page's CSS — Slack or Notion can't hide, restyle, or suppress it.",
  },
];
