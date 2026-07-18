export const siteConfig = {
  name: "LeakLock",
  tagline: "Stop credential leaks before you paste them",
  description:
    "A local-first Chrome extension that catches secrets in your clipboard before they land in ChatGPT, Slack, or GitHub.",
  github: "https://github.com/leaklock/leaklock",
  chromeStore: "https://chrome.google.com/webstore/detail/leaklock",
  version: "1.2.0",
  patternCount: 21,
} as const;

export const navLinks = [
  { label: "Playground", href: "#playground" },
  { label: "Privacy", href: "#privacy" },
  { label: "Architecture", href: "#architecture" },
  { label: "Secrets", href: "#secrets" },
  { label: "FAQ", href: "#faq" },
] as const;
