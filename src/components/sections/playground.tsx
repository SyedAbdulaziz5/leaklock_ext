"use client";

import { useState } from "react";
import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { BrowserFrame } from "@/components/shared/browser-frame";
import { ScenarioCard } from "@/components/playground/scenario-card";
import { PasteTarget } from "@/components/playground/paste-target";
import { playgroundScenarios } from "@/lib/playground-data";

export function Playground() {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  async function handleCopy(id: string, snippet: string) {
    try {
      await navigator.clipboard.writeText(snippet);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId((current) => (current === id ? null : current)), 1600);
    } catch {
      // clipboard access denied — nothing to fall back to in a static demo
    }
  }

  return (
    <section id="playground" className="border-t border-border/60 py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Try it yourself"
          title="Watch it catch a secret in real time"
          description="Copy a fake credential below, then paste it into the box like you would in ChatGPT or Slack. Everything runs in this tab — nothing is sent anywhere."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-[280px_1fr]">
          <div className="flex flex-col gap-2">
            <p className="mb-1 font-mono text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
              1. Copy a fake secret
            </p>
            {playgroundScenarios.map((scenario) => (
              <ScenarioCard
                key={scenario.id}
                scenario={scenario}
                copied={copiedId === scenario.id}
                onCopy={() => handleCopy(scenario.id, scenario.snippet)}
              />
            ))}
          </div>

          <div className="flex flex-col">
            <p className="mb-3 font-mono text-[11px] font-semibold uppercase tracking-widest text-muted-foreground">
              2. Paste it below
            </p>
            <BrowserFrame url="app.slack.com" className="flex-1">
              <PasteTarget />
            </BrowserFrame>
          </div>
        </div>
      </Container>
    </section>
  );
}
