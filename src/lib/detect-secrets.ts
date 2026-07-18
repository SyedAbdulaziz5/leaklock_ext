import type { Severity } from "@/lib/secrets-data";

export interface SecretMatch {
  type: string;
  severity: Severity;
  value: string;
  placeholder: string;
}

interface DemoPattern {
  type: string;
  severity: Severity;
  regex: RegExp;
  placeholder: string;
  contextRequire?: string[];
}

/**
 * A small, deliberately bounded subset of the real detector in
 * src/patterns.js — same ReDoS-safe principles (negated character classes,
 * hard length ceilings, anchored literal prefixes), enough to power a live
 * client-side demo without shipping the full 21-pattern registry to the browser.
 */
const DEMO_PATTERNS: DemoPattern[] = [
  {
    type: "AWS Access Key",
    severity: "critical",
    regex: /\b((?:AKIA|ASIA)[A-Z0-9]{16})\b/g,
    placeholder: "[REDACTED_AWS_KEY]",
  },
  {
    type: "AWS Secret Key",
    severity: "critical",
    regex: /\b([a-zA-Z0-9+/]{40})\b/g,
    contextRequire: ["aws", "secret", "access"],
    placeholder: "[REDACTED_AWS_SECRET]",
  },
  {
    type: "GitHub Token",
    severity: "critical",
    regex: /\b((?:gh[pousr]_[a-zA-Z0-9]{36,255})|(?:github_pat_[a-zA-Z0-9_]{20,255}))\b/g,
    placeholder: "[REDACTED_GITHUB_TOKEN]",
  },
  {
    type: "OpenAI API Key",
    severity: "critical",
    regex: /\b(sk-(?!ant-)(?:proj-|none-)?[a-zA-Z0-9_-]{20,200})\b/g,
    placeholder: "[REDACTED_OPENAI_KEY]",
  },
  {
    type: "Stripe Secret Key",
    severity: "critical",
    regex: /\b(sk_live_[0-9a-zA-Z]{24,100})\b/g,
    placeholder: "[REDACTED_STRIPE_KEY]",
  },
  {
    type: "Database URL",
    severity: "critical",
    regex:
      /((?:postgres|postgresql|mysql|mongodb(?:\+srv)?|redis):\/\/[^:\s"'`[\]]{1,128}:[^@\s"'`[\]]{1,256}@[^\s"'`[\]/]{1,128}(?:\/[^\s"'`[\]]{0,128})?)/gi,
    placeholder: "[REDACTED_DB_URL]",
  },
  {
    type: "Private Key Block",
    severity: "critical",
    regex:
      /-----BEGIN (?:RSA |EC |DSA |OPENSSH )?PRIVATE KEY-----[\r\nA-Za-z0-9+/= \t]{20,4096}-----END (?:RSA |EC |DSA |OPENSSH )?PRIVATE KEY-----/g,
    placeholder: "[REDACTED_PRIVATE_KEY]",
  },
  {
    type: "JWT Token",
    severity: "high",
    regex: /\b(eyJ[a-zA-Z0-9_-]{10,200}\.eyJ[a-zA-Z0-9_-]{10,4000}\.[a-zA-Z0-9_-]{10,200})\b/g,
    placeholder: "[REDACTED_JWT]",
  },
  {
    type: "NPM Token",
    severity: "high",
    regex: /\b(npm_[a-zA-Z0-9]{36})\b/g,
    placeholder: "[REDACTED_NPM_TOKEN]",
  },
  {
    type: "Slack Token",
    severity: "high",
    regex: /\b(xox[baprs]-[0-9]{10,13}-[0-9]{10,13}-[a-zA-Z0-9]{24,50})\b/g,
    placeholder: "[REDACTED_SLACK_TOKEN]",
  },
];

const MAX_SCAN_LENGTH = 50_000;

export function detectSecrets(text: string): SecretMatch[] {
  if (!text || text.length > MAX_SCAN_LENGTH) return [];

  const lower = text.toLowerCase();
  const matches: SecretMatch[] = [];
  const seen = new Set<string>();

  for (const pattern of DEMO_PATTERNS) {
    if (pattern.contextRequire && !pattern.contextRequire.some((w) => lower.includes(w))) {
      continue;
    }
    const found = text.match(pattern.regex);
    if (!found) continue;
    for (const value of found) {
      const key = `${pattern.type}:${value}`;
      if (seen.has(key)) continue;
      seen.add(key);
      matches.push({
        type: pattern.type,
        severity: pattern.severity,
        value,
        placeholder: pattern.placeholder,
      });
    }
  }

  return matches;
}

export function maskSecrets(text: string, matches: SecretMatch[]): string {
  let sanitized = text;
  for (const m of matches) {
    sanitized = sanitized.split(m.value).join(m.placeholder);
  }
  return sanitized;
}
