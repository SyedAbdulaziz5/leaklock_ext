import { Check, Minus, X } from "lucide-react";
import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { cn } from "@/lib/utils";
import { comparisonColumns, comparisonRows, type ComparisonValue } from "@/lib/comparison-data";

function ValueIcon({ value }: { value: ComparisonValue }) {
  if (value === true) {
    return (
      <span className="inline-flex size-5 items-center justify-center rounded-full bg-brand/15 text-brand">
        <Check className="size-3.5" strokeWidth={2.5} />
      </span>
    );
  }
  if (value === "partial") {
    return (
      <span className="inline-flex size-5 items-center justify-center rounded-full bg-amber-500/15 text-amber-500">
        <Minus className="size-3.5" strokeWidth={2.5} />
      </span>
    );
  }
  return (
    <span className="inline-flex size-5 items-center justify-center rounded-full bg-muted text-muted-foreground/60">
      <X className="size-3.5" strokeWidth={2.5} />
    </span>
  );
}

export function Comparison() {
  return (
    <section className="border-t border-border/60 py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Comparison"
          title="How this differs from other options"
          description="Cloud clipboard managers and enterprise DLP solve adjacent problems — neither is built for the accidental paste."
        />

        <div className="mt-12 overflow-x-auto rounded-xl border border-border">
          <table className="w-full min-w-[560px] border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-border">
                <th scope="col" className="px-5 py-3.5 font-medium text-muted-foreground">
                  Feature
                </th>
                {comparisonColumns.map((col) => (
                  <th
                    key={col.key}
                    scope="col"
                    className={cn(
                      "px-5 py-3.5 text-center font-medium",
                      col.key === "leaklock" ? "bg-brand/5 text-foreground" : "text-muted-foreground",
                    )}
                  >
                    {col.label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {comparisonRows.map((row, i) => (
                <tr
                  key={row.feature}
                  className={cn(i !== comparisonRows.length - 1 && "border-b border-border")}
                >
                  <th scope="row" className="px-5 py-3.5 font-normal text-foreground">
                    {row.feature}
                  </th>
                  <td className="bg-brand/5 px-5 py-3.5 text-center">
                    <ValueIcon value={row.leaklock} />
                  </td>
                  <td className="px-5 py-3.5 text-center">
                    <ValueIcon value={row.cloudClipboard} />
                  </td>
                  <td className="px-5 py-3.5 text-center">
                    <ValueIcon value={row.enterpriseDlp} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Container>
    </section>
  );
}
