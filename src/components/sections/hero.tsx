"use client";

import { useReducedMotion, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { GithubIcon } from "@/components/icons/github-icon";
import { Container } from "@/components/shared/container";
import { BrowserFrame } from "@/components/shared/browser-frame";
import { DetectionModal } from "@/components/shared/detection-modal";
import { Button } from "@/components/ui/button";
import { easeOut, fadeUp } from "@/lib/motion";
import { siteConfig } from "@/lib/site-config";

export function Hero() {
  const reduce = useReducedMotion();
  const enter = reduce ? { initial: false, animate: {} } : fadeUp;

  return (
    <section className="relative overflow-hidden pt-16 pb-14 sm:pt-24 sm:pb-16 lg:pt-28 lg:pb-20">
      <Container className="relative">
        <div className="grid items-end gap-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 xl:gap-16">
          <div className="max-w-[32rem]">
            <motion.p
              {...enter}
              transition={easeOut}
              className="font-mono text-[11px] font-medium tracking-[0.12em] text-brand uppercase"
            >
              Local · Open source · No servers
            </motion.p>

            <motion.h1
              {...enter}
              transition={{ ...easeOut, delay: reduce ? 0 : 0.03 }}
              className="font-heading mt-4 text-[2.5rem] font-semibold leading-[1.04] tracking-[-0.038em] text-foreground sm:text-[3.25rem] lg:text-[3.5rem]"
            >
              LeakLock
            </motion.h1>

            <motion.p
              {...enter}
              transition={{ ...easeOut, delay: reduce ? 0 : 0.05 }}
              className="mt-3.5 text-[1.125rem] font-medium leading-snug tracking-[-0.022em] text-foreground/70 sm:text-[1.3125rem]"
            >
              Catches secrets{" "}
              <span className="text-brand">before</span> you paste them.
            </motion.p>

            <motion.p
              {...enter}
              transition={{ ...easeOut, delay: reduce ? 0 : 0.07 }}
              className="mt-3.5 max-w-[26rem] text-[15px] leading-[1.65] text-muted-foreground"
            >
              AWS keys, GitHub tokens, JWTs, database URLs — blocked at paste-time
              in ChatGPT, Slack, and GitHub. Runs entirely on your machine.
            </motion.p>

            <motion.div
              {...enter}
              transition={{ ...easeOut, delay: reduce ? 0 : 0.09 }}
              className="mt-8 flex flex-wrap items-center gap-2.5"
            >
              <Button
                size="lg"
                className="btn-elevated h-10 bg-ink px-4 text-[13px] text-ink-foreground hover:bg-ink/90 sm:h-11 sm:px-5"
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
                className="h-10 px-4 text-[13px] sm:h-11 sm:px-5"
                render={<a href="#playground">Try the playground</a>}
              />
              <Button
                variant="ghost"
                size="lg"
                className="h-10 px-2.5 text-[13px] text-muted-foreground sm:h-11"
                render={
                  <a href={siteConfig.github} target="_blank" rel="noreferrer">
                    <GithubIcon className="size-3.5" />
                    Source
                  </a>
                }
              />
            </motion.div>

            <motion.dl
              {...enter}
              transition={{ ...easeOut, delay: reduce ? 0 : 0.12 }}
              className="mt-10 grid grid-cols-3 gap-3 border-t border-border/80 pt-6 sm:mt-11 sm:gap-5 sm:pt-7"
            >
              {[
                { k: "Permissions", v: "storage only" },
                { k: "Network", v: "zero requests" },
                { k: "Patterns", v: `${siteConfig.patternCount} detectors` },
              ].map((item) => (
                <div key={item.k} className="min-w-0">
                  <dt className="font-mono text-[10px] tracking-[0.08em] text-muted-foreground uppercase">
                    {item.k}
                  </dt>
                  <dd className="mt-1 truncate text-[13px] font-medium tracking-[-0.01em] text-foreground">
                    {item.v}
                  </dd>
                </div>
              ))}
            </motion.dl>
          </div>

          <motion.div
            initial={reduce ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ ...easeOut, delay: reduce ? 0 : 0.08 }}
            className="relative min-w-0"
          >
            <BrowserFrame url="chatgpt.com">
              <div className="relative min-h-[280px] bg-ink-surface px-4 py-7 sm:min-h-[360px] sm:px-7 sm:py-9">
                <div
                  className="mx-auto flex max-w-sm flex-col gap-2 opacity-[0.32] select-none"
                  aria-hidden
                >
                  <div className="max-w-[88%] rounded-2xl rounded-tl-md bg-ink-elevated px-3.5 py-2.5 text-[13px] leading-snug text-ink-muted">
                    Paste your env and I&apos;ll debug the connection.
                  </div>
                  <div className="ml-auto max-w-[90%] rounded-2xl rounded-tr-md bg-brand/14 px-3.5 py-2.5 text-left font-mono text-[11px] leading-relaxed text-ink-foreground/90">
                    AWS_ACCESS_KEY_ID=AKIA…
                    <br />
                    DATABASE_URL=postgres://…
                  </div>
                </div>

                <div className="absolute inset-0 flex items-center justify-center bg-ink/55 px-3 sm:px-4">
                  <DetectionModal
                    types={[
                      { label: "AWS Access Key", severity: "critical" },
                      { label: "Database URL", severity: "critical" },
                    ]}
                    preview={
                      <>
                        DATABASE_URL=
                        <mark className="rounded-[3px] bg-warning/18 px-0.5 font-medium text-[#92400e]">
                          [REDACTED_DB_URL]
                        </mark>
                        {"\n"}
                        AWS_ACCESS_KEY_ID=
                        <mark className="rounded-[3px] bg-warning/18 px-0.5 font-medium text-[#92400e]">
                          [REDACTED_AWS_KEY]
                        </mark>
                      </>
                    }
                  />
                </div>
              </div>
            </BrowserFrame>
          </motion.div>
        </div>
      </Container>
    </section>
  );
}
