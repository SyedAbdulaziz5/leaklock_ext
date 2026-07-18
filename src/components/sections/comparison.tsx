import { Check } from "lucide-react";
import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { cn } from "@/lib/utils";
import { comparisonColumns, comparisonRows, type ComparisonValue } from "@/lib/comparison-data";

function ValueIcon({ value }: { value: ComparisonValue }) {
  if (value === true) {
    return <Check className="size-3.5 text-signal-mint" strokeWidth={2.5} aria-label="Yes" />;
  }
  if (value === "partial") {
    return <span className="font-mono text-[13px] text-signal-amber" aria-label="Partial">~</span>;
  }
  return <span className="font-mono text-[13px] text-ink-paper-soft/50" aria-label="No">—</span>;
}

export function Comparison() {
  return (
    <section className="band-ink scroll-mt-14 section-pad">
      <Container>
        <Reveal>
          <SectionHeading
            mode="ink"
            eyebrow="Comparison"
            title="Built for the accidental paste."
            description="Cloud clipboard managers and enterprise DLP solve adjacent problems. Neither is a personal, local paste guard."
          />
        </Reveal>

        {/* Desktop / tablet table */}
        <div className="mt-12 hidden overflow-hidden rounded-md border border-ink-line sm:mt-14 sm:block">
          <table className="w-full border-collapse text-left text-[13px]">
            <thead>
              <tr className="border-b border-ink-line">
                <th scope="col" className="font-mono px-4 py-3.5 text-[11px] font-medium tracking-[0.04em] text-ink-paper-soft uppercase sm:px-5">
                  Feature
                </th>
                {comparisonColumns.map((col) => (
                  <th
                    key={col.key}
                    scope="col"
                    className={cn(
                      "font-mono px-4 py-3.5 text-center text-[11px] font-medium tracking-[0.04em] uppercase sm:px-5",
                      col.key === "leaklock"
                        ? "relative border-t-2 border-t-signal-mint bg-ink-bg-raised text-ink-paper"
                        : "text-ink-paper-soft",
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
                  className={cn(i !== comparisonRows.length - 1 && "border-b border-ink-line")}
                >
                  <th scope="row" className="px-4 py-3 font-normal text-ink-paper sm:px-5 sm:py-3.5">
                    {row.feature}
                  </th>
                  <td className="bg-ink-bg-raised px-4 py-3 text-center sm:px-5 sm:py-3.5">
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

        {/* Mobile stacked cards */}
        <div className="mt-12 flex flex-col gap-3 sm:hidden">
          {comparisonRows.map((row) => (
            <div key={row.feature} className="rounded-md border border-ink-line bg-ink-bg-raised p-4">
              <p className="text-[13px] text-ink-paper">{row.feature}</p>
              <div className="mt-3 grid grid-cols-3 gap-2">
                {comparisonColumns.map((col) => (
                  <div key={col.key} className="flex flex-col items-center gap-1.5">
                    <span className="font-mono text-center text-[9.5px] tracking-[0.04em] text-ink-paper-soft uppercase">
                      {col.label}
                    </span>
                    <ValueIcon value={row[col.key]} />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
