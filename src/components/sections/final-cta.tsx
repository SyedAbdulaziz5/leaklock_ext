import { ArrowRight } from "lucide-react";
import { GithubIcon } from "@/components/icons/github-icon";
import { Container } from "@/components/shared/container";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/lib/site-config";

export function FinalCta() {
  return (
    <section className="border-t border-border/60 py-20 sm:py-28">
      <Container className="flex flex-col items-center rounded-2xl border border-border bg-card px-6 py-14 text-center sm:px-12">
        <h2 className="max-w-lg text-balance text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
          Paste with confidence.
        </h2>
        <p className="mt-3 max-w-md text-balance text-base text-muted-foreground">
          Free, open source, and it never phones home. Install it in under a
          minute.
        </p>

        <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row">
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
        </div>

        <p className="mt-6 text-xs text-muted-foreground">
          No account. No tracking. v{siteConfig.version} · MIT License
        </p>
      </Container>
    </section>
  );
}
