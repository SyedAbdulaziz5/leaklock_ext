import { ArrowRight } from "lucide-react";
import { GithubIcon } from "@/components/icons/github-icon";
import { Container } from "@/components/shared/container";
import { BrowserFrame } from "@/components/shared/browser-frame";
import { DetectionModal } from "@/components/shared/detection-modal";
import { RedactedHeadline } from "@/components/shared/redacted-headline";
import { Button } from "@/components/ui/button";
import { installHref, installLabel, siteConfig } from "@/lib/site-config";

const HEADLINE_WORDS = ["Catches", "secrets", "before", "you", "paste", "them."];

export function Hero() {
  return (
    <section className="band-paper relative overflow-hidden pt-14 pb-16 sm:pt-20 sm:pb-20 lg:pt-24 lg:pb-24">
      <Container className="relative">
        <div className="grid items-start gap-14 lg:grid-cols-[55%_45%] lg:gap-10">
          <div className="max-w-[34rem]">
            <p className="eyebrow flex items-center gap-2 text-paper-ink-soft">
              <span aria-hidden className="size-[6px] shrink-0 rounded-full bg-signal-mint" />
              Local · Open source · No servers
            </p>

            <h1 className="font-display mt-5 text-[2.75rem] leading-[1.04] font-bold tracking-[-0.02em] text-paper-ink sm:text-[3.75rem] lg:text-[4.25rem] lg:leading-[1.02]">
              <RedactedHeadline words={HEADLINE_WORDS} mintWords={["before"]} />
            </h1>

            <p className="mt-6 max-w-[28rem] text-[1.0625rem] leading-[1.6] text-paper-ink-soft">
              AWS keys, GitHub tokens, JWTs, database URLs — blocked at paste-time
              in ChatGPT, Slack, and GitHub. Runs entirely on your machine.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button
                variant="primary"
                size="lg"
                render={
                  <a href={installHref} target="_blank" rel="noreferrer">
                    {installLabel}
                    <ArrowRight className="size-3.5" />
                  </a>
                }
              />
              <Button
                variant="secondary-paper"
                size="lg"
                render={
                  <a href={siteConfig.github} target="_blank" rel="noreferrer">
                    <GithubIcon className="size-3.5" />
                    View source
                  </a>
                }
              />
            </div>

            <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-paper-line pt-6 sm:mt-12">
              {[
                { k: "Permissions", v: "storage · activeTab" },
                { k: "Network", v: "zero requests" },
                { k: "Patterns", v: `${siteConfig.patternCount} detectors` },
              ].map((item) => (
                <div key={item.k} className="min-w-0">
                  <dt className="eyebrow text-[10px] text-paper-ink-soft">{item.k}</dt>
                  <dd className="mt-1 truncate font-mono text-[13px] font-medium text-paper-ink">
                    {item.v}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="relative min-w-0">
            <BrowserFrame url="chatgpt.com">
              <div className="relative min-h-[280px] bg-ink-bg px-4 py-7 sm:min-h-[340px] sm:px-7 sm:py-9">
                <div
                  className="mx-auto flex max-w-sm flex-col gap-2 opacity-30 select-none"
                  aria-hidden
                >
                  <div className="max-w-[88%] rounded-sm bg-ink-bg-raised px-3.5 py-2.5 text-[13px] leading-snug text-ink-paper-soft">
                    Paste your env and I&apos;ll debug the connection.
                  </div>
                  <div className="ml-auto max-w-[90%] rounded-sm bg-signal-mint/12 px-3.5 py-2.5 text-left font-mono text-[11px] leading-relaxed text-ink-paper/90">
                    AWS_ACCESS_KEY_ID=AKIA…
                    <br />
                    DATABASE_URL=postgres://…
                  </div>
                </div>

                <div className="absolute inset-0 flex items-center justify-center bg-ink-bg/70 px-3 sm:px-4">
                  <DetectionModal
                    types={[
                      { label: "AWS Access Key", severity: "critical" },
                      { label: "Database URL", severity: "critical" },
                    ]}
                    preview={
                      <>
                        DATABASE_URL=
                        <mark className="rounded-[3px] bg-signal-amber/18 px-0.5 font-medium text-signal-amber">
                          [REDACTED_DB_URL]
                        </mark>
                        {"\n"}
                        AWS_ACCESS_KEY_ID=
                        <mark className="rounded-[3px] bg-signal-amber/18 px-0.5 font-medium text-signal-amber">
                          [REDACTED_AWS_KEY]
                        </mark>
                      </>
                    }
                  />
                </div>
              </div>
            </BrowserFrame>
          </div>
        </div>
      </Container>
    </section>
  );
}
