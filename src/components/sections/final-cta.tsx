import { Container } from "@/components/shared/container";
import { Button } from "@/components/ui/button";
import { installHref, installLabel, siteConfig } from "@/lib/site-config";

export function FinalCta() {
  return (
    <section className="band-ink section-pad">
      <Container>
        <div className="mx-auto max-w-lg text-center">
          <p className="font-mono text-[15px] leading-relaxed text-ink-paper">
            <span className="text-signal-mint">$</span> chrome://extensions →{" "}
            <span className="text-ink-paper">Load unpacked</span>
            <span className="cursor-blink inline-block h-[1em] w-[0.5em] translate-y-[0.14em] bg-signal-mint" />
          </p>
          <p className="mt-3 text-[14px] leading-[1.55] text-ink-paper-soft">
            Clone the repo, open Chrome extensions, enable Developer mode, then load the extension folder.
          </p>

          <div className="mt-8 flex justify-center">
            <Button
              variant="primary"
              size="lg"
              render={
                <a href={installHref} target="_blank" rel="noreferrer">
                  {installLabel}
                </a>
              }
            />
          </div>

          <p className="mt-8 font-mono text-[11px] tracking-[0.04em] text-ink-paper-soft/70">
            No account · No tracking · v{siteConfig.version} · MIT
          </p>
        </div>
      </Container>
    </section>
  );
}
