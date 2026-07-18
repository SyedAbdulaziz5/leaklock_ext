import { ArrowRight } from "lucide-react";
import { GithubIcon } from "@/components/icons/github-icon";
import { Container } from "@/components/shared/container";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site-config";

export function FinalCta() {
  return (
    <section className="section-rule py-16 sm:py-24 lg:py-28">
      <Container>
        <div className="surface-ink bg-ink-surface relative overflow-hidden rounded-[14px] px-6 py-14 text-center sm:px-12 sm:py-16 lg:py-20">
          <div className="relative mx-auto max-w-md">
            <p className="font-mono text-[11px] font-medium tracking-[0.12em] text-emerald uppercase">
              Install
            </p>
            <h2 className="font-heading mt-3.5 text-balance text-[1.875rem] font-semibold tracking-[-0.032em] text-ink-foreground sm:text-[2.375rem]">
              Paste with confidence.
            </h2>
            <p className="mx-auto mt-3.5 max-w-sm text-[15px] leading-[1.65] text-ink-muted">
              Free, open source, never phones home. Under a minute to install.
            </p>

            <div className="mt-8 flex flex-col items-stretch justify-center gap-2.5 sm:flex-row sm:items-center">
              <Button
                size="lg"
                className="btn-elevated h-10 bg-brand px-5 text-[13px] text-brand-foreground hover:bg-brand/92 sm:h-11"
                render={
                  <a href={siteConfig.chromeStore} target="_blank" rel="noreferrer">
                    Add to Chrome
                    <ArrowRight className="size-3.5 opacity-80" />
                  </a>
                }
              />
              <Button
                variant="outline"
                size="lg"
                className="h-10 border-ink-border bg-transparent px-5 text-[13px] text-ink-foreground shadow-none hover:bg-ink-elevated sm:h-11"
                render={
                  <a href={siteConfig.github} target="_blank" rel="noreferrer">
                    <GithubIcon className="size-3.5" />
                    View source
                  </a>
                }
              />
            </div>

            <p className="mt-8 font-mono text-[11px] tracking-wide text-ink-muted/80">
              No account · No tracking · v{siteConfig.version} · MIT
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}
