export const faqs = [
  {
    question: "Does LeakLock send anything to a server?",
    answer:
      "No. LeakLock requests zero host permissions and makes zero network requests. The manifest only declares the \"storage\" permission, used to persist your whitelist and settings in chrome.storage.local. You can verify this yourself — the source is on GitHub and the manifest is nine lines long.",
  },
  {
    question: "How does it detect secrets without reading everything I type?",
    answer:
      "LeakLock only inspects the clipboard contents at the moment of a paste event — it never monitors keystrokes. Detection runs through a two-stage local scanner: a fast literal pre-filter, then a set of bounded, ReDoS-safe regular expressions, all executed synchronously in the content script.",
  },
  {
    question: "Will it block me from pasting an AWS key into the AWS console?",
    answer:
      "No. LeakLock ships with a default whitelist for known credential-management surfaces (AWS console, 1Password, Bitwarden, localhost) and lets you add any domain to a permanent or session-only trust list in one click from the warning dialog.",
  },
  {
    question: "What happens when I hit \"Mask & Paste\"?",
    answer:
      "The matched secret substrings are replaced with descriptive placeholders like [REDACTED_AWS_KEY] before the text is inserted into the page — the redaction happens in memory, in your browser, before a single character reaches the input field.",
  },
  {
    question: "Does it slow down pasting large text blocks?",
    answer:
      "Pastes are capped at a 500KB scan window and gated by a quick literal pre-filter before any regex runs, so pasting a multi-megabyte log file returns in well under a frame — no visible delay, no dropped input.",
  },
  {
    question: "Can I disable specific detectors?",
    answer:
      "Yes. Every one of the 21 built-in patterns has an individual toggle in the extension popup, grouped by category (Cloud, VCS, AI, Payments, and more), so you can turn off ones that produce false positives in your workflow.",
  },
  {
    question: "Is this a replacement for enterprise DLP?",
    answer:
      "No — LeakLock is a personal safety net for the accidental paste, not a compliance product. It has no central policy management, no reporting dashboard, and no ability to enforce rules across a fleet of machines. It's built for the individual developer, by design.",
  },
] as const;
