import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";
import { CodePanel } from "@/components/shared/code-panel";
import { privacyClaims } from "@/lib/privacy-data";

export function Privacy() {
  return (
    <section id="privacy" className="band-paper scroll-mt-14 section-pad">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="Privacy"
            title="Prove it from the manifest — not a policy page."
            description="Every claim below is verifiable by reading the manifest. No host permissions. No outbound calls. Only storage and activeTab."
          />
        </Reveal>

        <p className="mt-4 font-mono text-[12px] text-paper-ink-soft">
          Full legal policy:{" "}
          <a href="/privacy" className="text-paper-ink underline underline-offset-2">
            leaklock-ext.vercel.app/privacy
          </a>
        </p>

        <div className="mt-12 grid gap-10 lg:grid-cols-[1fr_1.05fr] lg:items-start lg:gap-12">
          <ul>
            {privacyClaims.map((claim, i) => (
              <li
                key={claim.title}
                className="flex gap-4 border-t border-paper-line py-5 first:pt-0"
              >
                <span className="font-mono text-[13px] text-paper-ink-soft/70 tabular-nums">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="min-w-0">
                  <h3 className="font-display text-[1.0625rem] font-semibold tracking-[-0.01em] text-paper-ink">
                    {claim.title}
                  </h3>
                  <p className="mt-1.5 text-[0.9375rem] leading-[1.6] text-paper-ink-soft">
                    {claim.description}
                  </p>
                </div>
              </li>
            ))}
          </ul>

          <CodePanel
            title="manifest.json"
            badge={
              <span className="font-mono rounded-sm border border-signal-mint/25 bg-signal-mint/10 px-1.5 py-0.5 text-[10px] text-signal-mint">
                verified
              </span>
            }
          >
            <span className="text-ink-paper-soft">{"{"}</span>
            {"\n  "}
            <span className="text-signal-indigo">&quot;manifest_version&quot;</span>
            <span className="text-ink-paper-soft">: </span>
            <span className="text-signal-amber">3</span>
            <span className="text-ink-paper-soft">,</span>
            {"\n  "}
            <mark className="rounded-[2px] bg-signal-mint/10 px-0.5">
              <span className="text-signal-indigo">&quot;permissions&quot;</span>
              <span className="text-ink-paper-soft">: [</span>
              <span className="text-signal-mint">&quot;storage&quot;</span>
              <span className="text-ink-paper-soft">, </span>
              <span className="text-signal-mint">&quot;activeTab&quot;</span>
              <span className="text-ink-paper-soft">],</span>
            </mark>
            {"\n\n  "}
            <mark className="rounded-[2px] bg-signal-mint/10 px-0.5 italic">
              <span className="text-ink-paper-soft/70">
                {'// no "host_permissions" — none requested'}
              </span>
            </mark>
            {"\n  "}
            <span className="text-signal-indigo">&quot;content_scripts&quot;</span>
            <span className="text-ink-paper-soft">: [</span>
            {"\n    "}
            <span className="text-ink-paper-soft">{"{"}</span>
            {"\n      "}
            <span className="text-signal-indigo">&quot;matches&quot;</span>
            <span className="text-ink-paper-soft">: [</span>
            <span className="text-signal-mint">&quot;&lt;all_urls&gt;&quot;</span>
            <span className="text-ink-paper-soft">],</span>
            {"\n      "}
            <mark className="rounded-[2px] bg-signal-mint/10 px-0.5">
              <span className="text-signal-indigo">&quot;run_at&quot;</span>
              <span className="text-ink-paper-soft">: </span>
              <span className="text-signal-mint">&quot;document_start&quot;</span>
            </mark>
            {"\n    "}
            <span className="text-ink-paper-soft">{"}"}</span>
            {"\n  "}
            <span className="text-ink-paper-soft">]</span>
            {"\n"}
            <span className="text-ink-paper-soft">{"}"}</span>
          </CodePanel>
        </div>
      </Container>
    </section>
  );
}
