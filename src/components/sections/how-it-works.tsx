import { Container } from "@/components/shared/container";
import { SectionHeading } from "@/components/shared/section-heading";
import { Reveal } from "@/components/shared/reveal";

/* ─── Step 1: Paste visual ────────────────────────────────────────────────── */
function StepOneFigure() {
  return (
    <div className="overflow-hidden rounded-md border border-paper-line bg-paper-bg-raised">
      {/* Browser chrome */}
      <div className="flex items-center gap-1.5 border-b border-paper-line bg-paper-bg px-3 py-2.5">
        <span className="size-2 rounded-full bg-paper-line" />
        <span className="size-2 rounded-full bg-paper-line" />
        <span className="size-2 rounded-full bg-paper-line" />
        <span className="ml-2 flex-1 rounded bg-paper-bg px-2 py-0.5 font-mono text-[10px] text-paper-ink-soft">
          chatgpt.com
        </span>
      </div>
      {/* Chat composer */}
      <div className="p-3">
        <div className="rounded border border-paper-line bg-paper-bg p-2.5">
          <p className="font-mono text-[11px] leading-[1.65] text-paper-ink-soft">
            Hey team, here&apos;s the config:{" "}
          </p>
          <p className="mt-1 font-mono text-[11px] leading-[1.65]">
            <span className="text-paper-ink">AWS_ACCESS_KEY_ID</span>
            <span className="text-paper-ink-soft">=</span>
            <span className="rounded-sm bg-signal-amber/15 px-0.5 font-medium text-signal-amber">
              AKIAIOSFODNN7EXAMPLE
            </span>
          </p>
          <p className="font-mono text-[11px] leading-[1.65]">
            <span className="text-paper-ink">AWS_SECRET_ACCESS_KEY</span>
            <span className="text-paper-ink-soft">=</span>
            <span className="rounded-sm bg-signal-amber/15 px-0.5 font-medium text-signal-amber">
              wJalrXUtnFEMI/K7MDENG…
            </span>
          </p>
          <div className="mt-2 flex items-center justify-between">
            <span className="font-mono text-[10px] text-paper-ink-soft/50">
              Message ChatGPT
            </span>
            <kbd className="rounded border border-paper-line bg-paper-bg px-1.5 py-0.5 font-mono text-[10px] text-paper-ink-soft">
              ⌘V
            </kbd>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ─── Step 2: Modal visual ────────────────────────────────────────────────── */
function StepTwoFigure() {
  return (
    <div className="overflow-hidden rounded-md border border-ink-line bg-[#161c19]">
      {/* Modal header */}
      <div
        className="border-b border-ink-line px-4 py-3"
        style={{ borderLeft: "3px solid #E8963C" }}
      >
        <p className="text-[13px] font-semibold text-ink-paper">
          Sensitive data detected
        </p>
        <p className="mt-0.5 font-mono text-[11px] text-ink-paper-soft">
          Paste blocked —{" "}
          <span className="font-semibold text-signal-amber">2 secrets</span> in
          clipboard
        </p>
      </div>
      {/* Body */}
      <div className="px-4 py-3">
        <p className="mb-1.5 font-mono text-[9.5px] uppercase tracking-[0.05em] text-ink-paper-soft/60">
          Detected
        </p>
        <div className="mb-3 flex flex-wrap gap-1.5">
          {["AWS Access Key", "AWS Secret Key"].map((t) => (
            <span
              key={t}
              className="rounded border border-signal-amber/30 bg-signal-amber/10 px-1.5 py-0.5 font-mono text-[10.5px] text-signal-amber"
            >
              {t}
            </span>
          ))}
        </div>
        <p className="mb-1.5 font-mono text-[9.5px] uppercase tracking-[0.05em] text-ink-paper-soft/60">
          Preview
        </p>
        <div className="rounded border border-ink-line bg-[#0d1210] px-2.5 py-2 font-mono text-[10.5px] leading-[1.6] text-ink-paper-soft">
          AWS_ACCESS_KEY_ID=
          <span className="rounded-sm bg-signal-amber/18 px-0.5 font-medium text-signal-amber">
            [REDACTED_AWS_KEY]
          </span>
          {"\n"}
          AWS_SECRET_ACCESS_KEY=
          <span className="rounded-sm bg-signal-amber/18 px-0.5 font-medium text-signal-amber">
            [REDACTED_AWS_SECRET]
          </span>
        </div>
      </div>
      {/* Footer */}
      <div className="grid grid-cols-3 gap-1.5 border-t border-ink-line px-3 py-2.5">
        {["Allow Once", "Trust Session", "Mask & Paste"].map((label, i) => (
          <div
            key={label}
            className={[
              "rounded px-1 py-1.5 text-center font-mono text-[10px] font-medium",
              i === 2
                ? "bg-signal-mint text-ink-bg"
                : "border border-ink-line text-ink-paper-soft",
            ].join(" ")}
          >
            {label}
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── Step 3: Outcome visual ─────────────────────────────────────────────── */
function StepThreeFigure() {
  return (
    <div className="overflow-hidden rounded-md border border-paper-line bg-paper-bg-raised">
      <div className="border-b border-paper-line bg-paper-bg px-3 py-2.5">
        <p className="font-mono text-[10px] uppercase tracking-[0.05em] text-paper-ink-soft">
          Your three options
        </p>
      </div>
      <div className="flex flex-col gap-2 p-3">
        {[
          {
            label: "Mask & Paste",
            desc: "Replaces secrets with [REDACTED_…] placeholders",
            accent: "text-signal-mint",
            dot: "bg-signal-mint",
            bold: true,
          },
          {
            label: "Allow Once",
            desc: "Pastes as-is, just this one time",
            accent: "text-paper-ink-soft",
            dot: "bg-paper-line",
            bold: false,
          },
          {
            label: "Trust Session",
            desc: "Pauses scanning for this site until you close the tab",
            accent: "text-signal-indigo",
            dot: "bg-signal-indigo",
            bold: false,
          },
        ].map(({ label, desc, accent, dot, bold }) => (
          <div
            key={label}
            className="flex items-start gap-2.5 rounded border border-paper-line bg-paper-bg p-2.5"
          >
            <span
              className={`mt-1 size-[7px] shrink-0 rounded-full ${dot}`}
            />
            <div>
              <p
                className={`text-[12px] font-semibold leading-tight ${bold ? accent : "text-paper-ink"}`}
              >
                {label}
              </p>
              <p className="mt-0.5 text-[11px] leading-[1.4] text-paper-ink-soft">
                {desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── Section ─────────────────────────────────────────────────────────────── */
const STEPS = [
  {
    num: "01",
    eyebrow: "Paste",
    title: "You paste on any website",
    body: "Doesn't matter if it's ChatGPT, Slack, Notion, or a plain textarea — LeakLock watches every paste event from the moment the page loads.",
    Figure: StepOneFigure,
  },
  {
    num: "02",
    eyebrow: "Detect",
    title: "Paste is blocked instantly",
    body: "If a credential pattern matches, the paste is cancelled and a modal shows you exactly what was caught, with secrets already redacted in the preview.",
    Figure: StepTwoFigure,
  },
  {
    num: "03",
    eyebrow: "Choose",
    title: "You decide what happens next",
    body: "Mask the secrets and paste the safe version, allow it once if you know what you're doing, or trust the current site for the whole session.",
    Figure: StepThreeFigure,
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="band-paper scroll-mt-14 section-pad">
      <Container>
        <Reveal>
          <SectionHeading
            eyebrow="How it works"
            eyebrowDot="mint"
            title="Install once. Protected everywhere."
            description="No configuration, no account. The extension wakes up on every tab and runs silently until it needs to warn you."
          />
        </Reveal>

        <div className="relative mt-12 grid gap-8 sm:mt-14 lg:grid-cols-3 lg:gap-6">
          {/* Connector lines between steps (desktop only) */}
          <div
            aria-hidden
            className="pointer-events-none absolute top-[1.6rem] right-[33.5%] left-[33.5%] hidden h-px bg-paper-line lg:block"
          />

          {STEPS.map(({ num, eyebrow, title, body, Figure }) => (
            <Reveal key={num}>
              <article className="flex flex-col gap-5">
                {/* Step number + label */}
                <div className="flex items-center gap-3">
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-sm border border-paper-line bg-paper-bg-raised font-mono text-[11px] font-semibold text-paper-ink">
                    {num}
                  </span>
                  <span className="font-mono text-[10.5px] uppercase tracking-[0.06em] text-paper-ink-soft">
                    {eyebrow}
                  </span>
                </div>

                {/* Visual frame */}
                <Figure />

                {/* Text */}
                <div>
                  <h3 className="font-display text-[1.0625rem] font-semibold leading-tight tracking-[-0.01em] text-paper-ink">
                    {title}
                  </h3>
                  <p className="mt-2 text-[0.9375rem] leading-[1.65] text-paper-ink-soft">
                    {body}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
