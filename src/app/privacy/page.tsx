import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";
import { Container } from "@/components/shared/container";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How LeakLock handles paste data, local storage, and permissions. Zero servers, zero telemetry.",
};

export default function PrivacyPolicyPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="band-paper flex-1">
        <Container className="section-pad max-w-[42rem]">
          <p className="eyebrow mb-4 text-paper-ink-soft">
            <span aria-hidden className="mr-2 inline-block size-[6px] rounded-full bg-signal-mint" />
            Legal
          </p>
          <h1 className="font-display text-[2rem] font-semibold tracking-[-0.02em] text-paper-ink sm:text-[2.5rem]">
            Privacy Policy
          </h1>
          <p className="mt-3 font-mono text-[12px] text-paper-ink-soft">
            Last updated: July 18, 2026 · Applies to LeakLock v{siteConfig.version}
          </p>

          <div className="mt-10 space-y-8 text-[1.0625rem] leading-[1.65] text-paper-ink-soft">
            <section>
              <h2 className="font-display mb-2 text-[1.125rem] font-semibold text-paper-ink">
                Summary
              </h2>
              <p>
                LeakLock is a local-first Chrome extension. It inspects clipboard text
                only at the moment of a paste event, inside your browser. It does not
                send clipboard contents, browsing history, or analytics to any server.
                There is no account system and no remote backend operated by LeakLock.
              </p>
            </section>

            <section>
              <h2 className="font-display mb-2 text-[1.125rem] font-semibold text-paper-ink">
                What we access
              </h2>
              <ul className="list-disc space-y-2 pl-5">
                <li>
                  <strong className="text-paper-ink">Paste clipboard text (ephemeral)</strong> —
                  When you paste into a webpage, LeakLock’s content script may read the
                  pasted text long enough to scan it for known secret patterns. The text
                  is not uploaded. If no secret is found, processing ends immediately.
                </li>
                <li>
                  <strong className="text-paper-ink">Content scripts on pages you visit</strong> —
                  The extension injects a script on web pages so it can listen for paste
                  events. It does not scrape page content for secrets outside paste events.
                </li>
                <li>
                  <strong className="text-paper-ink">Active tab (popup only)</strong> —
                  The popup uses the active-tab permission to show the current site’s
                  hostname for trust/whitelist controls. Page content is not read for this.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="font-display mb-2 text-[1.125rem] font-semibold text-paper-ink">
                What we store locally
              </h2>
              <p className="mb-3">
                Data is stored only in Chrome’s local extension storage on your device
                (<code className="font-mono text-[0.9em] text-paper-ink"> chrome.storage.local</code>
                / session):
              </p>
              <ul className="list-disc space-y-2 pl-5">
                <li>On/off toggle and per-pattern enable flags</li>
                <li>Custom trusted domains (permanent whitelist)</li>
                <li>Session trust list (until the browser session ends)</li>
                <li>
                  Detection history: domain hostname, secret <em>types</em> (not the secret
                  values), timestamp, and whether you chose Mask &amp; Paste
                </li>
                <li>Aggregate counts for the dashboard badge</li>
              </ul>
              <p className="mt-3">
                Secret values themselves are never written to storage.
              </p>
            </section>

            <section>
              <h2 className="font-display mb-2 text-[1.125rem] font-semibold text-paper-ink">
                What we do not collect
              </h2>
              <ul className="list-disc space-y-2 pl-5">
                <li>No network requests from the extension to LeakLock or third parties</li>
                <li>No analytics, crash reporting, or advertising SDKs</li>
                <li>No sale or sharing of personal data</li>
                <li>No account, email, or identity collection</li>
              </ul>
            </section>

            <section>
              <h2 className="font-display mb-2 text-[1.125rem] font-semibold text-paper-ink">
                Permissions
              </h2>
              <ul className="list-disc space-y-2 pl-5">
                <li>
                  <code className="font-mono text-[0.9em] text-paper-ink">storage</code> —
                  Persist settings, whitelist, and local detection history.
                </li>
                <li>
                  <code className="font-mono text-[0.9em] text-paper-ink">activeTab</code> —
                  Read the current tab’s URL hostname in the popup for trust controls.
                </li>
                <li>
                  Content scripts matching <code className="font-mono text-[0.9em] text-paper-ink">&lt;all_urls&gt;</code> —
                  Required so paste protection works on ChatGPT, Slack, GitHub, and other
                  sites where credentials are accidentally pasted. No{" "}
                  <code className="font-mono text-[0.9em] text-paper-ink">host_permissions</code>{" "}
                  are requested for arbitrary site data access.
                </li>
              </ul>
            </section>

            <section>
              <h2 className="font-display mb-2 text-[1.125rem] font-semibold text-paper-ink">
                Retention &amp; deletion
              </h2>
              <p>
                Local history is capped (most recent entries only). You can clear
                extension data at any time via Chrome → Extensions → LeakLock →
                Remove, or by clearing site/extension data in Chrome settings. Uninstalling
                removes all locally stored LeakLock data.
              </p>
            </section>

            <section>
              <h2 className="font-display mb-2 text-[1.125rem] font-semibold text-paper-ink">
                Children
              </h2>
              <p>
                LeakLock is a developer tool and is not directed at children under 13.
              </p>
            </section>

            <section>
              <h2 className="font-display mb-2 text-[1.125rem] font-semibold text-paper-ink">
                Changes
              </h2>
              <p>
                If this policy changes, we will update the date above and the copy on
                this page. Material changes will also be noted in the extension changelog
                when practical.
              </p>
            </section>

            <section>
              <h2 className="font-display mb-2 text-[1.125rem] font-semibold text-paper-ink">
                Contact
              </h2>
              <p>
                Questions about privacy: open an issue on{" "}
                <a
                  href={siteConfig.github}
                  className="text-paper-ink underline underline-offset-2"
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub
                </a>
                .
              </p>
            </section>
          </div>

          <p className="mt-12 border-t border-paper-line pt-6 font-mono text-[12px] text-paper-ink-soft">
            <Link href="/" className="text-paper-ink underline underline-offset-2">
              ← Back to LeakLock
            </Link>
            {" · "}
            Policy URL for Chrome Web Store:{" "}
            <span className="text-paper-ink">{siteConfig.url}/privacy</span>
          </p>
        </Container>
      </main>
      <Footer />
    </>
  );
}
