"use client";

import { useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ShieldCheck } from "lucide-react";
import { DetectionModal } from "@/components/shared/detection-modal";
import { detectSecrets, maskSecrets, type SecretMatch } from "@/lib/detect-secrets";
import { easeOutFast } from "@/lib/motion";

interface PendingPaste {
  text: string;
  matches: SecretMatch[];
  selStart: number;
  selEnd: number;
}

export function PasteTarget() {
  const [value, setValue] = useState("");
  const [pending, setPending] = useState<PendingPaste | null>(null);
  const [safeToast, setSafeToast] = useState(false);
  const [trustToast, setTrustToast] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const reduce = useReducedMotion();
  const liveId = useId();

  useEffect(() => {
    if (!pending) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        setPending(null);
        textareaRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [pending]);

  function insertAt(text: string, selStart: number, selEnd: number) {
    setValue((current) => current.slice(0, selStart) + text + current.slice(selEnd));
    requestAnimationFrame(() => {
      const el = textareaRef.current;
      if (!el) return;
      const pos = selStart + text.length;
      el.focus();
      el.setSelectionRange(pos, pos);
    });
  }

  function handlePaste(e: React.ClipboardEvent<HTMLTextAreaElement>) {
    const text = e.clipboardData.getData("text");
    const matches = detectSecrets(text);
    const selStart = e.currentTarget.selectionStart;
    const selEnd = e.currentTarget.selectionEnd;

    if (matches.length === 0) {
      setSafeToast(true);
      window.setTimeout(() => setSafeToast(false), 1800);
      return;
    }

    e.preventDefault();
    setPending({ text, matches, selStart, selEnd });
  }

  function resolve(action: "allow" | "mask" | "trust") {
    if (!pending) return;
    const { text, matches, selStart, selEnd } = pending;
    const resolved = action === "mask" ? maskSecrets(text, matches) : text;
    insertAt(resolved, selStart, selEnd);
    setPending(null);
    if (action === "trust") {
      setTrustToast(true);
      window.setTimeout(() => setTrustToast(false), 2200);
    }
  }

  const status =
    safeToast
      ? "No secrets — pasted normally."
      : trustToast
        ? "Trusted until you close the tab."
        : "";

  return (
    <div className="relative bg-[#0e1016] px-4 py-5 sm:px-6 sm:py-6">
      <div className="mx-auto flex max-w-lg flex-col gap-3">
        <div className="flex items-center gap-2 text-[12px] text-ink-muted">
          <span className="flex size-[22px] items-center justify-center rounded-[6px] bg-[#1a1d27] font-mono text-[10px] font-medium text-ink-foreground/90">
            #
          </span>
          <span className="font-medium tracking-[-0.01em] text-ink-foreground/80">
            eng-secrets-test
          </span>
          <span className="ml-auto font-mono text-[10px] tracking-wide text-ink-muted/60 uppercase">
            demo
          </span>
        </div>

        <div className="overflow-hidden rounded-[10px] border border-ink-border bg-ink-elevated focus-within:border-brand/30 focus-within:ring-2 focus-within:ring-brand/20">
          <textarea
            ref={textareaRef}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            onPaste={handlePaste}
            rows={5}
            spellCheck={false}
            autoComplete="off"
            aria-label="Paste target for the LeakLock demo"
            aria-describedby={liveId}
            placeholder="Paste a fake secret here — detection runs in this tab only."
            className="scrollbar-ink caret-brand selection:bg-brand/20 w-full resize-none border-0 bg-transparent px-3.5 py-3 font-mono text-[13px] leading-[1.55] text-ink-foreground outline-none placeholder:text-ink-muted/50"
          />
          <div className="flex items-center justify-between border-t border-ink-border/70 px-3 py-2">
            <span className="font-mono text-[10px] text-ink-muted/55">Message #eng-secrets-test</span>
            <span className="rounded-[5px] bg-brand/90 px-2 py-0.5 text-[10px] font-medium text-white opacity-40">
              Send
            </span>
          </div>
        </div>

        <div className="flex min-h-[1.125rem] items-center justify-between gap-3">
          <p id={liveId} className="sr-only" aria-live="polite">
            {status}
          </p>
          <AnimatePresence mode="wait">
            {safeToast ? (
              <motion.div
                key="safe"
                initial={reduce ? false : { opacity: 0, y: 2 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={easeOutFast}
                className="flex items-center gap-1.5 text-[12px] text-emerald"
              >
                <ShieldCheck className="size-3.5 shrink-0" strokeWidth={2.25} />
                No secrets — pasted normally.
              </motion.div>
            ) : trustToast ? (
              <motion.div
                key="trust"
                initial={reduce ? false : { opacity: 0, y: 2 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={easeOutFast}
                className="flex items-center gap-1.5 text-[12px] text-ink-muted"
              >
                <ShieldCheck className="size-3.5 shrink-0" strokeWidth={2.25} />
                Trusted until you close the tab.
              </motion.div>
            ) : (
              <span key="empty" />
            )}
          </AnimatePresence>

          <button
            type="button"
            onClick={() => setValue("")}
            className="shrink-0 rounded-[5px] px-1.5 py-0.5 text-[12px] text-ink-muted transition-colors hover:bg-white/[0.04] hover:text-ink-foreground focus-visible:ring-2 focus-visible:ring-brand/35"
          >
            Clear
          </button>
        </div>
      </div>

      <AnimatePresence>
        {pending ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.12 }}
            className="absolute inset-0 flex items-center justify-center bg-ink/65 px-3 backdrop-blur-[2px] sm:px-4"
          >
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 4, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reduce ? undefined : { opacity: 0, y: 2, scale: 0.99 }}
              transition={easeOutFast}
              className="w-full max-w-[22rem]"
            >
              <DetectionModal
                types={pending.matches.map((m) => ({ label: m.type, severity: m.severity }))}
                secretCount={pending.matches.length}
                preview={<MaskedPreview text={pending.text} matches={pending.matches} />}
                interactive
                onAllow={() => resolve("allow")}
                onTrust={() => resolve("trust")}
                onMask={() => resolve("mask")}
              />
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

function MaskedPreview({ text, matches }: { text: string; matches: SecretMatch[] }) {
  if (matches.length === 0) return <>{text}</>;

  let remaining = text;
  const nodes: React.ReactNode[] = [];
  let key = 0;

  while (remaining.length > 0) {
    let earliest: { index: number; match: SecretMatch } | null = null;
    for (const m of matches) {
      const idx = remaining.indexOf(m.value);
      if (idx !== -1 && (earliest === null || idx < earliest.index)) {
        earliest = { index: idx, match: m };
      }
    }
    if (!earliest) {
      nodes.push(<span key={key++}>{remaining}</span>);
      break;
    }
    if (earliest.index > 0) {
      nodes.push(<span key={key++}>{remaining.slice(0, earliest.index)}</span>);
    }
    nodes.push(
      <mark key={key++} className="rounded-[3px] bg-warning/18 px-0.5 font-medium text-[#92400e]">
        {earliest.match.placeholder}
      </mark>,
    );
    remaining = remaining.slice(earliest.index + earliest.match.value.length);
  }

  return <>{nodes}</>;
}
