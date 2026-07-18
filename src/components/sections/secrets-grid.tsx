import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { cn } from "@/lib/utils";
import { secretPatterns } from "@/lib/secrets-data";
import { severityStyles } from "@/lib/severity";
import { siteConfig } from "@/lib/site-config";

export function SecretsGrid() {
  return (
    <section id="secrets" className="border-t border-border/60 py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Coverage"
          title={`${siteConfig.patternCount} secret types, out of the box`}
          description="Every pattern below ships in the extension today. Community pull requests can add more — see the pattern registry on GitHub."
        />

        <div className="mt-12 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {secretPatterns.map((pattern) => (
            <div
              key={pattern.id}
              className="flex items-center gap-3 rounded-lg border border-border bg-card px-4 py-3"
            >
              <span
                className={cn(
                  "size-2 shrink-0 rounded-full",
                  pattern.severity === "critical" && "bg-danger",
                  pattern.severity === "high" && "bg-amber-500",
                  pattern.severity === "medium" && "bg-brand",
                )}
              />
              <div className="min-w-0">
                <p className="truncate text-sm font-medium text-foreground">
                  {pattern.name}
                </p>
                <p className="truncate text-xs text-muted-foreground">
                  {pattern.category}
                </p>
              </div>
              <span
                className={cn(
                  "ml-auto shrink-0 rounded-md border px-1.5 py-0.5 text-[10px] font-medium uppercase tracking-wide",
                  severityStyles[pattern.severity],
                )}
              >
                {pattern.severity}
              </span>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
