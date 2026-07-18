import { ChevronRight } from "lucide-react";
import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { architectureSteps } from "@/lib/architecture-data";

export function Architecture() {
  return (
    <section id="architecture" className="border-t border-border/60 py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Architecture"
          title="Four steps, all on your machine"
          description="From the moment your cursor hits Cmd+V to the moment the modal appears, nothing crosses a network boundary."
        />

        <div className="mt-12 grid gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {architectureSteps.map((item, i) => (
            <div key={item.step} className="relative bg-card p-6">
              <div className="flex items-center justify-between">
                <span className="font-mono text-xs text-muted-foreground">
                  {item.step}
                </span>
                <item.icon className="size-4 text-brand" strokeWidth={2} />
              </div>
              <h3 className="mt-4 text-sm font-semibold text-foreground">
                {item.title}
              </h3>
              <p className="mt-1.5 text-sm text-muted-foreground">
                {item.description}
              </p>
              {i < architectureSteps.length - 1 ? (
                <ChevronRight className="pointer-events-none absolute top-6 right-0 z-10 hidden size-4 translate-x-1/2 text-muted-foreground/40 lg:block" />
              ) : null}
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
