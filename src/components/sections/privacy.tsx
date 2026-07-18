import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { CodePanel } from "@/components/shared/code-panel";
import { privacyClaims } from "@/lib/privacy-data";

export function Privacy() {
  return (
    <section id="privacy" className="border-t border-border/60 py-20 sm:py-28">
      <Container>
        <SectionHeading
          eyebrow="Privacy"
          title="Nothing you paste ever leaves your browser"
          description="Every claim below is verifiable by reading the manifest — not by trusting a privacy policy."
        />

        <div className="mt-12 grid gap-10 lg:grid-cols-2 lg:items-start">
          <div className="grid gap-4 sm:grid-cols-2">
            {privacyClaims.map((claim) => (
              <div
                key={claim.title}
                className="rounded-xl border border-border bg-card p-5"
              >
                <claim.icon className="size-5 text-brand" strokeWidth={2} />
                <h3 className="mt-3 text-sm font-semibold text-foreground">
                  {claim.title}
                </h3>
                <p className="mt-1.5 text-sm text-muted-foreground">
                  {claim.description}
                </p>
              </div>
            ))}
          </div>

          <CodePanel
            title="manifest.json"
            badge={
              <Badge variant="outline" className="border-brand/30 text-brand">
                verified
              </Badge>
            }
          >
            <span className="text-muted-foreground">{"{"}</span>
            {"\n  "}
            <span className="text-sky-400">&quot;manifest_version&quot;</span>
            <span className="text-muted-foreground">: </span>
            <span className="text-orange-300">3</span>
            <span className="text-muted-foreground">,</span>
            {"\n  "}
            <span className="text-sky-400">&quot;permissions&quot;</span>
            <span className="text-muted-foreground">: [</span>
            <span className="text-brand">&quot;storage&quot;</span>
            <span className="text-muted-foreground">, </span>
            <span className="text-brand">&quot;activeTab&quot;</span>
            <span className="text-muted-foreground">],</span>
            {"\n"}
            {"\n  "}
            <span className="text-muted-foreground/60 italic">
              {'// no "host_permissions" key — none requested'}
            </span>
            {"\n  "}
            <span className="text-sky-400">&quot;content_scripts&quot;</span>
            <span className="text-muted-foreground">: [</span>
            {"\n    "}
            <span className="text-muted-foreground">{"{"}</span>
            {"\n      "}
            <span className="text-sky-400">&quot;matches&quot;</span>
            <span className="text-muted-foreground">: [</span>
            <span className="text-brand">&quot;&lt;all_urls&gt;&quot;</span>
            <span className="text-muted-foreground">],</span>
            {"\n      "}
            <span className="text-sky-400">&quot;run_at&quot;</span>
            <span className="text-muted-foreground">: </span>
            <span className="text-brand">&quot;document_start&quot;</span>
            {"\n    "}
            <span className="text-muted-foreground">{"}"}</span>
            {"\n  "}
            <span className="text-muted-foreground">]</span>
            {"\n"}
            <span className="text-muted-foreground">{"}"}</span>
          </CodePanel>
        </div>
      </Container>
    </section>
  );
}
