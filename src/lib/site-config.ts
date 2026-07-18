export const siteConfig = {
  name: "LeakLock",
  tagline: "Stop credential leaks before you paste them",
  description:
    "A local-first Chrome extension that catches secrets in your clipboard before they land in ChatGPT, Slack, or GitHub.",
  url: "https://leaklock-ext.vercel.app",
  github: "https://github.com/SyedAbdulaziz5/leaklock_ext",
  /** Set once published; until then CTAs point at GitHub (load unpacked). */
  chromeStore: null as string | null,
  version: "1.2.0",
  patternCount: 21,
} as const;

/** Primary install destination — Chrome Store when available, else GitHub. */
export const installHref = siteConfig.chromeStore ?? siteConfig.github;
export const installLabel = siteConfig.chromeStore ? "Add to Chrome" : "Get the extension";

export const navLinks = [
  { label: "How it works", href: "#how-it-works" },
  { label: "Playground", href: "#playground" },
  { label: "Privacy", href: "#privacy" },
  { label: "Architecture", href: "#architecture" },
  { label: "FAQ", href: "#faq" },
  { label: "Policy", href: "/privacy" },
] as const;
