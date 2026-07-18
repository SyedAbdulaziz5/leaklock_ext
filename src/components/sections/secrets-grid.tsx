"use client";

import { useState } from "react";
import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { cn } from "@/lib/utils";
import { secretPatterns, type SecretPattern } from "@/lib/secrets-data";
import { siteConfig } from "@/lib/site-config";

const ACCENT_CYCLE = ["amber", "mint", "indigo"] as const;
type Accent = (typeof ACCENT_CYCLE)[number];

const ACCENT_BORDER: Record<Accent, string> = {
  amber: "border-l-signal-amber",
  mint: "border-l-signal-mint",
  indigo: "border-l-signal-indigo",
};

const ACCENT_TEXT: Record<Accent, string> = {
  amber: "text-signal-amber",
  mint: "text-signal-mint",
  indigo: "text-signal-indigo",
};

function groupByCategory(patterns: SecretPattern[]) {
  const order: string[] = [];
  const map = new Map<string, SecretPattern[]>();
  for (const p of patterns) {
    if (!map.has(p.category)) {
      map.set(p.category, []);
      order.push(p.category);
    }
    map.get(p.category)!.push(p);
  }
  return order.map((category, i) => ({
    category,
    accent: ACCENT_CYCLE[i % ACCENT_CYCLE.length],
    items: map.get(category)!,
  }));
}

export function SecretsGrid() {
  const groups = groupByCategory(secretPatterns);

  return (
    <section id="secrets" className="band-paper scroll-mt-14 section-pad">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Coverage"
            title={`${siteConfig.patternCount} secret types, shipped.`}
            description="Same registry the extension uses. Community PRs welcome for new providers."
          />
        </Reveal>

        <div className="mt-12 grid gap-8 sm:mt-14 sm:grid-cols-2 lg:grid-cols-3">
          {groups.map((group) => (
            <div key={group.category}>
              <h3
                className={cn(
                  "eyebrow mb-3 text-[11px]",
                  ACCENT_TEXT[group.accent],
                )}
              >
                {group.category}
              </h3>
              <ul className="flex flex-col gap-1.5">
                {group.items.map((pattern) => (
                  <DetectorRow key={pattern.id} pattern={pattern} accent={group.accent} />
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

function DetectorRow({ pattern, accent }: { pattern: SecretPattern; accent: Accent }) {
  const [open, setOpen] = useState(false);
  const critical = pattern.severity === "critical";

  return (
    <li
      className={cn(
        "border-l-[3px] bg-paper-bg-raised px-3 py-2.5 transition-colors duration-150",
        ACCENT_BORDER[accent],
      )}
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onFocus={() => setOpen(true)}
      onBlur={() => setOpen(false)}
      tabIndex={0}
    >
      <div className="flex items-center justify-between gap-3">
        <span className="truncate font-mono text-[12.5px] font-medium text-paper-ink">
          {pattern.name}
        </span>
        <span
          aria-label={critical ? "Critical severity" : "High severity"}
          className={cn(
            "size-[8px] shrink-0",
            critical
              ? "bg-signal-amber"
              : "border border-signal-amber bg-transparent",
          )}
        />
      </div>
      <div
        className={cn(
          "grid transition-[grid-template-rows] duration-150 ease-out",
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]",
        )}
      >
        <div className="overflow-hidden">
          <p className="mt-1.5 truncate font-mono text-[11px] text-paper-ink-soft">
            {pattern.example}
          </p>
        </div>
      </div>
    </li>
  );
}
