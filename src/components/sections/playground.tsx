"use client";

import { useState } from "react";
import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { BrowserFrame } from "@/components/shared/browser-frame";
import { Reveal } from "@/components/shared/reveal";
import { ScenarioCard } from "@/components/playground/scenario-card";
import { PasteTarget } from "@/components/playground/paste-target";
import { playgroundScenarios } from "@/lib/playground-data";

export function Playground() {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  async function handleCopy(id: string, snippet: string) {
    try {
      await navigator.clipboard.writeText(snippet);
      setCopiedId(id);
      window.setTimeout(() => setCopiedId((current) => (current === id ? null : current)), 1400);
    } catch {
      // clipboard denied
    }
  }

  return (
    <section id="playground" className="band-ink relative scroll-mt-14 section-pad">
      <Container>
        <Reveal>
          <SectionHeading
            mode="ink"
            eyebrowDot="amber"
            eyebrow="01 — See it work"
            title={
              <>
                Paste a fake secret.{" "}
                <span className="text-signal-mint">Watch it get caught.</span>
              </>
            }
            description="Copy one below, then paste into the chat box. Detection runs in this tab — nothing leaves your browser."
          />
        </Reveal>

        <div className="mt-12 grid gap-0 overflow-hidden rounded-md border border-ink-line lg:mt-14 lg:grid-cols-[minmax(220px,280px)_1fr]">
          <div className="flex flex-col gap-1.5 border-b border-ink-line bg-ink-bg-raised p-4 sm:p-6 lg:border-r lg:border-b-0">
            <p className="eyebrow mb-1.5 text-[10px] text-ink-paper-soft">01 — Copy</p>
            {playgroundScenarios.map((scenario, i) => (
              <ScenarioCard
                key={scenario.id}
                scenario={scenario}
                index={i}
                copied={copiedId === scenario.id}
                onCopy={() => handleCopy(scenario.id, scenario.snippet)}
              />
            ))}
          </div>

          <div className="bg-ink-bg p-4 sm:p-6">
            <p className="eyebrow mb-2.5 text-[10px] text-ink-paper-soft">02 — Paste into Slack</p>
            <BrowserFrame url="app.slack.com">
              <PasteTarget />
            </BrowserFrame>
          </div>
        </div>
      </Container>
    </section>
  );
}
