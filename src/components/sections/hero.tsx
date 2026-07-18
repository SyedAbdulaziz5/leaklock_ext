"use client";

import { motion } from "framer-motion";
import { ArrowRight, ShieldOff, Wifi, ListChecks } from "lucide-react";
import { GithubIcon } from "@/components/icons/github-icon";
import { Container } from "@/components/shared/container";
import { BrowserFrame } from "@/components/shared/browser-frame";
import { DetectionModal } from "@/components/shared/detection-modal";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site-config";

const trustItems = [
  { icon: Wifi, label: "Zero network requests" },
  { icon: ShieldOff, label: "Zero telemetry" },
  { icon: ListChecks, label: `${siteConfig.patternCount} built-in detectors` },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-16 pb-20 sm:pt-24 sm:pb-28">
      <div
        aria-hidden="true"
        className="bg-grid mask-fade-b pointer-events-none absolute inset-0 opacity-[0.35]"
      />
      <Container className="relative flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="inline-flex items-center gap-2 rounded-full border border-border bg-muted/40 px-3 py-1 text-xs text-muted-foreground"
        >
          <span className="size-1.5 rounded-full bg-brand" />
          Open source · MIT licensed
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut", delay: 0.05 }}
          className="mt-6 max-w-3xl text-balance text-4xl font-semibold tracking-tight text-foreground sm:text-5xl sm:leading-[1.1]"
        >
          Stop credential leaks before you paste them.
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut", delay: 0.1 }}
          className="mt-4 max-w-xl text-balance text-base text-muted-foreground sm:text-lg"
        >
          LeakLock catches AWS keys, GitHub tokens, and database URLs the
          moment you paste them into ChatGPT, Slack, or GitHub — entirely on
          your machine, with no server in the loop.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: "easeOut", delay: 0.15 }}
          className="mt-8 flex flex-col items-center gap-3 sm:flex-row"
        >
          <Button
            size="lg"
            className="h-10 bg-brand px-5 text-sm text-brand-foreground hover:bg-brand/85"
            render={
              <a href={siteConfig.chromeStore} target="_blank" rel="noreferrer">
                Add to Chrome — it&apos;s free
                <ArrowRight className="size-4" />
              </a>
            }
          />
          <Button
            variant="outline"
            size="lg"
            className="h-10 px-5 text-sm"
            render={
              <a href={siteConfig.github} target="_blank" rel="noreferrer">
                <GithubIcon className="size-4" />
                View source
              </a>
            }
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.25 }}
          className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2"
        >
          {trustItems.map((item) => (
            <span
              key={item.label}
              className="flex items-center gap-1.5 text-xs text-muted-foreground"
            >
              <item.icon className="size-3.5" />
              {item.label}
            </span>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.3 }}
          className="relative mt-16 w-full max-w-4xl"
        >
          <BrowserFrame url="chat.openai.com" className="text-left">
            <div className="relative bg-background/60 px-6 py-10 sm:px-10 sm:py-14">
              <div className="mx-auto flex max-w-lg flex-col gap-4 opacity-50 blur-[1px] select-none">
                <div className="max-w-[80%] rounded-2xl rounded-tl-sm bg-muted px-4 py-2.5 text-sm text-muted-foreground">
                  Sure — paste your environment config and I&apos;ll help you
                  debug the connection.
                </div>
                <div className="ml-auto max-w-[85%] rounded-2xl rounded-tr-sm bg-brand/15 px-4 py-2.5 text-left font-mono text-xs text-foreground">
                  DATABASE_URL=postgres://admin:••••••••@db.internal:5432/prod
                  <br />
                  AWS_ACCESS_KEY_ID=AKIAIOSFODNN7EXAMPLE
                </div>
              </div>

              <div className="absolute inset-0 flex items-center justify-center bg-background/40 px-4 backdrop-blur-[2px]">
                <DetectionModal
                  types={[
                    { label: "AWS Access Key", severity: "critical" },
                    { label: "Database URL", severity: "critical" },
                  ]}
                  preview={
                    <>
                      DATABASE_URL=
                      <mark className="rounded-sm bg-amber-400/20 px-0.5 font-medium text-amber-300">
                        [REDACTED_DB_URL]
                      </mark>
                      {"\n"}
                      AWS_ACCESS_KEY_ID=
                      <mark className="rounded-sm bg-amber-400/20 px-0.5 font-medium text-amber-300">
                        [REDACTED_AWS_KEY]
                      </mark>
                    </>
                  }
                />
              </div>
            </div>
          </BrowserFrame>
        </motion.div>
      </Container>
    </section>
  );
}
