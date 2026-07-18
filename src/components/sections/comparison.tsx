import { Check, Minus, X } from "lucide-react";
import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { cn } from "@/lib/utils";
import { comparisonColumns, comparisonRows, type ComparisonValue } from "@/lib/comparison-data";

function ValueIcon({ value }: { value: ComparisonValue }) {
  if (value === true) {
    return (
      <span className="inline-flex size-[17px] items-center justify-center rounded-full bg-emerald/11 text-emerald">
        <Check className="size-2.5" strokeWidth={2.75} />
      </span>
    );
  }
  if (value === "partial") {
    return (
      <span className="inline-flex size-[17px] items-center justify-center rounded-full bg-warning/11 text-warning">
        <Minus className="size-2.5" strokeWidth={2.75} />
      </span>
    );
  }
  return (
    <span className="inline-flex size-[17px] items-center justify-center rounded-full bg-muted text-muted-foreground/35">
      <X className="size-2.5" strokeWidth={2.5} />
    </span>
  );
}

export function Comparison() {
  return (
    <section className="section-rule section-pad">
      <Container>
        <SectionHeading
          eyebrow="Comparison"
          title="Built for the accidental paste."
          description="Cloud clipboard managers and enterprise DLP solve adjacent problems. Neither is a personal, local paste guard."
        />

        <div className="surface mt-12 overflow-x-auto rounded-[12px] sm:mt-14">
          <table className="w-full min-w-[520px] border-collapse text-left text-[13px]">
            <thead>
              <tr className="border-b border-border">
                <th
                  scope="col"
                  className="px-4 py-3.5 font-medium text-muted-foreground sm:px-5"
                >
                  Feature
                </th>
                {comparisonColumns.map((col) => (
                  <th
                    key={col.key}
                    scope="col"
                    className={cn(
                      "px-4 py-3.5 text-center font-medium sm:px-5",
                      col.key === "leaklock"
                        ? "bg-brand/[0.03] text-foreground"
                        : "text-muted-foreground",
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
                  className={cn(i !== comparisonRows.length - 1 && "border-b border-border/55")}
                >
                  <th
                    scope="row"
                    className="px-4 py-3 font-normal text-foreground sm:px-5 sm:py-3.5"
                  >
                    {row.feature}
                  </th>
                  <td className="bg-brand/[0.02] px-4 py-3 text-center sm:px-5 sm:py-3.5">
                    <span className="inline-flex justify-center">
                      <ValueIcon value={row.leaklock} />
                    </span>
                  </td>
                  <td className="px-4 py-3 text-center sm:px-5 sm:py-3.5">
                    <span className="inline-flex justify-center">
                      <ValueIcon value={row.cloudClipboard} />
                    </span>
                  </td>
                  <td className="px-4 py-3 text-center sm:px-5 sm:py-3.5">
                    <span className="inline-flex justify-center">
                      <ValueIcon value={row.enterpriseDlp} />
                    </span>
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
