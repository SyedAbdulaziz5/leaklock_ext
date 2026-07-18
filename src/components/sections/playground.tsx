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
      window.setTimeout(() => setCopiedId((current) => (current === id ? null : current)), 1400);
    } catch {
      // clipboard denied
    }
  }

  return (
    <section id="playground" className="relative scroll-mt-[4.5rem] py-16 sm:py-24 lg:py-28">
      <Container>
        <div className="surface-ink bg-ink-surface overflow-hidden rounded-[14px]">
          <div className="border-b border-ink-border px-5 py-8 sm:px-9 sm:py-10">
            <SectionHeading
              light
              eyebrow="Playground"
              title={
                <>
                  Paste a fake secret.{" "}
                  <span className="text-emerald">Watch it get caught.</span>
                </>
              }
              description="Copy one below, then paste into the chat box. Detection runs in this tab — nothing leaves your browser."
            />
          </div>

          <div className="grid gap-0 lg:grid-cols-[minmax(210px,260px)_1fr]">
            <div className="flex flex-col gap-1.5 border-b border-ink-border p-4 sm:p-6 lg:border-r lg:border-b-0">
              <p className="mb-1.5 font-mono text-[10px] font-medium tracking-[0.12em] text-ink-muted uppercase">
                01 — Copy
              </p>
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

            <div className="p-4 sm:p-6">
              <p className="mb-2.5 font-mono text-[10px] font-medium tracking-[0.12em] text-ink-muted uppercase">
                02 — Paste into Slack
              </p>
              <BrowserFrame url="app.slack.com" className="shadow-none">
                <PasteTarget />
              </BrowserFrame>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
