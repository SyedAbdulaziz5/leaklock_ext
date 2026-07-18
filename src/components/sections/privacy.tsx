import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { CodePanel } from "@/components/shared/code-panel";
import { privacyClaims } from "@/lib/privacy-data";

export function Privacy() {
  return (
    <section id="privacy" className="section-rule scroll-mt-[4.5rem] section-pad">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[1fr_1.02fr] lg:items-start lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Privacy"
              title="Prove it from the manifest — not a policy page."
              description="Every claim below is verifiable by reading nine lines of JSON. No host permissions. No outbound calls. Storage only."
            />

            <ul className="surface mt-10 overflow-hidden rounded-[12px] sm:mt-12">
              {privacyClaims.map((claim, i) => (
                <li
                  key={claim.title}
                  className={[
                    "flex gap-3.5 px-4 py-4 sm:gap-4 sm:px-5 sm:py-[1.125rem]",
                    i !== privacyClaims.length - 1 ? "border-b border-border/70" : "",
                  ].join(" ")}
                >
                  <claim.icon
                    className="mt-0.5 size-[17px] shrink-0 text-brand"
                    strokeWidth={1.75}
                    aria-hidden
                  />
                  <div className="min-w-0">
                    <h3 className="text-[14px] font-semibold tracking-[-0.015em] text-foreground sm:text-[15px]">
                      {claim.title}
                    </h3>
                    <p className="mt-1 text-[13px] leading-[1.6] text-muted-foreground sm:leading-[1.65]">
                      {claim.description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <CodePanel
            title="manifest.json"
            badge={
              <Badge
                variant="outline"
                className="h-5 rounded-[5px] border-emerald/25 bg-emerald/10 px-1.5 font-mono text-[10px] text-emerald"
              >
                verified
              </Badge>
            }
          >
            <span className="text-ink-muted">{"{"}</span>
            {"\n  "}
            <span className="text-[#a5b4fc]">&quot;manifest_version&quot;</span>
            <span className="text-ink-muted">: </span>
            <span className="text-warning">3</span>
            <span className="text-ink-muted">,</span>
            {"\n  "}
            <span className="text-[#a5b4fc]">&quot;permissions&quot;</span>
            <span className="text-ink-muted">: [</span>
            <span className="text-emerald">&quot;storage&quot;</span>
            <span className="text-ink-muted">, </span>
            <span className="text-emerald">&quot;activeTab&quot;</span>
            <span className="text-ink-muted">],</span>
            {"\n\n  "}
            <span className="text-ink-muted/60 italic">
              {'// no "host_permissions" — none requested'}
            </span>
            {"\n  "}
            <span className="text-[#a5b4fc]">&quot;content_scripts&quot;</span>
            <span className="text-ink-muted">: [</span>
            {"\n    "}
            <span className="text-ink-muted">{"{"}</span>
            {"\n      "}
            <span className="text-[#a5b4fc]">&quot;matches&quot;</span>
            <span className="text-ink-muted">: [</span>
            <span className="text-emerald">&quot;&lt;all_urls&gt;&quot;</span>
            <span className="text-ink-muted">],</span>
            {"\n      "}
            <span className="text-[#a5b4fc]">&quot;run_at&quot;</span>
            <span className="text-ink-muted">: </span>
            <span className="text-emerald">&quot;document_start&quot;</span>
            {"\n    "}
            <span className="text-ink-muted">{"}"}</span>
            {"\n  "}
            <span className="text-ink-muted">]</span>
            {"\n"}
            <span className="text-ink-muted">{"}"}</span>
          </CodePanel>
        </div>
      </Container>
    </section>
  );
}
