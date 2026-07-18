import { Database, Globe, HardDrive, WifiOff, type LucideIcon } from "lucide-react";

export interface PrivacyClaim {
  icon: LucideIcon;
  title: string;
  description: string;
}

export const privacyClaims: PrivacyClaim[] = [
  {
    icon: Database,
    title: 'Only the "storage" permission',
    description:
      "Used solely to save your whitelist and pattern toggles in chrome.storage.local. That's the entire permission surface.",
  },
  {
    icon: Globe,
    title: "Zero host permissions",
    description:
      "No host_permissions key in the manifest. LeakLock can't be granted access to read data from specific sites the way most extensions are.",
  },
  {
    icon: WifiOff,
    title: "Zero network requests",
    description:
      "No fetch, no XHR, no analytics SDK, no error reporting. Search the source for a network call — there isn't one.",
  },
  {
    icon: HardDrive,
    title: "100% local execution",
    description:
      "Every regex runs synchronously inside the content script, in your browser, on your machine, the instant you paste.",
  },
];
