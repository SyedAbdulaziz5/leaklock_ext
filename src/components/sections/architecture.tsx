import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { architectureSteps } from "@/lib/architecture-data";

const CHIPS: Record<string, string> = {
  "01": "document_start",
  "02": '"AKIA"',
  "03": "<10MB paste, no freeze",
  "04": "closed shadow root",
};

export function Architecture() {
  return (
    <section id="architecture" className="band-ink scroll-mt-14 section-pad">
      <Container>
        <Reveal>
          <SectionHeading
            mode="ink"
            eyebrow="Architecture"
            title="Four steps. Zero network hops."
            description="From Cmd+V to the warning modal — everything stays inside the content script on your machine."
          />
        </Reveal>

        <div className="relative mt-14 sm:mt-16">
          <div
            aria-hidden
            className="absolute top-[2.85rem] right-0 left-0 hidden h-px bg-signal-mint/30 lg:block"
          />
          <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {architectureSteps.map((item) => (
              <li key={item.step} className="relative min-w-0">
                <div className="relative flex items-center gap-2 lg:block">
                  <span
                    aria-hidden
                    className="relative z-10 flex size-[9px] shrink-0 items-center justify-center rounded-full bg-signal-mint lg:mb-6"
                  />
                  <span className="font-mono text-[13px] text-signal-mint lg:hidden">
                    {item.step}
                  </span>
                </div>

                <div className="relative overflow-hidden">
                  <span
                    aria-hidden
                    className="font-mono pointer-events-none absolute -top-3 -left-1 text-[4.5rem] leading-none font-semibold text-ink-paper/[0.06] select-none"
                  >
                    {item.step}
                  </span>
                  <h3 className="font-display relative text-[1.0625rem] font-semibold tracking-[-0.01em] text-ink-paper">
                    {item.title}
                  </h3>
                  <p className="relative mt-2 text-[0.9375rem] leading-[1.6] text-ink-paper-soft">
                    {item.description}
                  </p>
                  {CHIPS[item.step] ? (
                    <span className="font-mono relative mt-3 inline-flex rounded-sm border border-ink-line bg-ink-bg-raised px-2 py-1 text-[11px] text-signal-mint">
                      {CHIPS[item.step]}
                    </span>
                  ) : null}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Container>
    </section>
  );
}
