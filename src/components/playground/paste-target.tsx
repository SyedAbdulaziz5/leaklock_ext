"use client";

import { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ShieldCheck } from "lucide-react";
import { DetectionModal } from "@/components/shared/detection-modal";
import { detectSecrets, maskSecrets, type SecretMatch } from "@/lib/detect-secrets";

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
      window.setTimeout(() => setSafeToast(false), 2200);
      return; // let the browser paste normally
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
      window.setTimeout(() => setTrustToast(false), 2600);
    }
  }

  return (
    <div className="relative bg-background/60 px-5 py-6 sm:px-8 sm:py-8">
      <div className="mx-auto flex max-w-lg flex-col gap-3">
        <div className="flex items-center gap-2 text-xs text-muted-foreground">
          <span className="flex size-6 items-center justify-center rounded-full bg-muted font-mono text-[10px] font-medium text-foreground">
            #
          </span>
          eng-secrets-test
        </div>

        <textarea
          ref={textareaRef}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onPaste={handlePaste}
          rows={5}
          aria-label="Paste target for the LeakLock demo"
          placeholder="Paste a fake secret here (or copy one from the left) — nothing typed here ever leaves this page."
          className="w-full resize-none rounded-lg border border-border bg-card px-3.5 py-3 font-mono text-[13px] leading-relaxed text-foreground outline-none placeholder:text-muted-foreground/70 focus:border-foreground/25"
        />

        <div className="flex items-center justify-between">
          <AnimatePresence>
            {safeToast ? (
              <motion.div
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 4 }}
                transition={{ duration: 0.15 }}
                className="flex items-center gap-1.5 text-xs text-brand"
              >
                <ShieldCheck className="size-3.5" />
                No secrets detected — pasted normally.
              </motion.div>
            ) : trustToast ? (
              <motion.div
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 4 }}
                transition={{ duration: 0.15 }}
                className="flex items-center gap-1.5 text-xs text-muted-foreground"
              >
                <ShieldCheck className="size-3.5" />
                This page trusted until you close the tab.
              </motion.div>
            ) : (
              <span />
            )}
          </AnimatePresence>

          <button
            type="button"
            onClick={() => setValue("")}
            className="text-xs text-muted-foreground transition-colors hover:text-foreground"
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
            transition={{ duration: 0.15 }}
            className="absolute inset-0 flex items-center justify-center bg-background/50 px-4 backdrop-blur-[2px]"
          >
            <motion.div
              initial={{ opacity: 0, y: 10, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 6, scale: 0.98 }}
              transition={{ duration: 0.18, ease: "easeOut" }}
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
      <mark key={key++} className="rounded-sm bg-amber-400/20 px-0.5 font-medium text-amber-300">
        {earliest.match.placeholder}
      </mark>,
    );
    remaining = remaining.slice(earliest.index + earliest.match.value.length);
  }

  return <>{nodes}</>;
}
