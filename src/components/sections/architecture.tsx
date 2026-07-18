import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { architectureSteps } from "@/lib/architecture-data";
import { cn } from "@/lib/utils";

export function Architecture() {
  return (
    <section id="architecture" className="section-rule scroll-mt-[4.5rem] section-pad">
      <Container>
        <SectionHeading
          eyebrow="Architecture"
          title="Four steps. Zero network hops."
          description="From Cmd+V to the warning modal — everything stays inside the content script on your machine."
        />

        <ol className="surface mt-12 grid gap-0 overflow-hidden rounded-[12px] sm:mt-14 sm:grid-cols-2 lg:grid-cols-4">
          {architectureSteps.map((item) => (
            <li
              key={item.step}
              className={cn(
                "relative p-5 sm:p-6",
                "border-t border-border/80 first:border-t-0",
                "sm:border-t-0 sm:border-l sm:border-border/80 sm:first:border-l-0",
              )}
            >
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] font-medium tracking-wide text-brand">
                  {item.step}
                </span>
                <item.icon
                  className="size-[15px] text-muted-foreground/65"
                  strokeWidth={1.75}
                  aria-hidden
                />
              </div>
              <h3 className="mt-4 text-[15px] font-semibold tracking-[-0.015em] text-foreground">
                {item.title}
              </h3>
              <p className="mt-1.5 text-[13px] leading-[1.6] text-muted-foreground sm:leading-[1.65]">
                {item.description}
              </p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
