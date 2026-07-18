export type ComparisonValue = boolean | "partial";

export interface ComparisonRow {
  feature: string;
  leaklock: ComparisonValue;
  cloudClipboard: ComparisonValue;
  enterpriseDlp: ComparisonValue;
}

export const comparisonRows: ComparisonRow[] = [
  { feature: "Runs entirely on-device", leaklock: true, cloudClipboard: false, enterpriseDlp: "partial" },
  { feature: "Zero network requests", leaklock: true, cloudClipboard: false, enterpriseDlp: false },
  { feature: "Open source", leaklock: true, cloudClipboard: "partial", enterpriseDlp: false },
  { feature: "Free", leaklock: true, cloudClipboard: "partial", enterpriseDlp: false },
  { feature: "No account required", leaklock: true, cloudClipboard: false, enterpriseDlp: false },
  { feature: "Blocks paste, not just logs it", leaklock: true, cloudClipboard: false, enterpriseDlp: "partial" },
  { feature: "Mask & redact before paste", leaklock: true, cloudClipboard: false, enterpriseDlp: false },
  { feature: "Works within seconds of install", leaklock: true, cloudClipboard: "partial", enterpriseDlp: false },
];

export const comparisonColumns = [
  { key: "leaklock", label: "LeakLock" },
  { key: "cloudClipboard", label: "Cloud clipboard tools" },
  { key: "enterpriseDlp", label: "Enterprise DLP" },
] as const;
