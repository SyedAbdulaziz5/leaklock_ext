import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { cn } from "@/lib/utils";
import { secretPatterns } from "@/lib/secrets-data";
import { siteConfig } from "@/lib/site-config";

export function SecretsGrid() {
  return (
    <section id="secrets" className="section-rule scroll-mt-[4.5rem] section-pad">
      <Container>
        <SectionHeading
          eyebrow="Coverage"
          title={`${siteConfig.patternCount} secret types, shipped.`}
          description="Same registry the extension uses. Community PRs welcome for new providers."
        />

        <div className="mt-12 columns-1 gap-2.5 sm:mt-14 sm:columns-2 sm:gap-3 lg:columns-3">
          {secretPatterns.map((pattern, i) => (
            <div
              key={pattern.id}
              className={cn(
                "mb-2.5 break-inside-avoid rounded-[9px] border border-border px-3.5 py-3 transition-[border-color] duration-150 sm:mb-3",
                i % 7 === 0
                  ? "surface"
                  : i % 3 === 0
                    ? "surface-quiet"
                    : "border-border/80 bg-[color-mix(in_srgb,var(--card)_40%,var(--paper))]",
              )}
            >
              <div className="flex items-center gap-2">
                <span
                  className={cn(
                    "size-[5px] shrink-0 rounded-full",
                    pattern.severity === "critical" && "bg-danger",
                    pattern.severity === "high" && "bg-warning",
                    pattern.severity === "medium" && "bg-emerald",
                  )}
                  aria-hidden
                />
                <p className="truncate text-[13px] font-medium tracking-[-0.012em] text-foreground">
                  {pattern.name}
                </p>
              </div>
              <p className="mt-1 pl-[13px] font-mono text-[10.5px] text-muted-foreground">
                {pattern.category} · {pattern.severity}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
