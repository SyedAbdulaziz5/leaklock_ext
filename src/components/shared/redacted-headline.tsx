"use client";

import { useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

export function RedactedHeadline({
  words,
  mintWords = [],
  className,
}: {
  words: string[];
  mintWords?: string[];
  className?: string;
}) {
  const reduce = useReducedMotion();

  return (
    <span className={cn("inline", className)}>
      {words.map((word, i) => {
        const isMint = mintWords.includes(word);
        return (
          <span key={`${word}-${i}`} className="relative mr-[0.28em] inline-block last:mr-0">
            <span
              className={cn(
                "relative border-b-[2px] border-signal-mint pb-0.5",
                !reduce && "redacted-word",
                isMint ? "text-signal-mint" : "",
              )}
              style={reduce ? undefined : ({ "--word-index": i } as React.CSSProperties)}
            >
              {word}
            </span>
            {!reduce ? (
              <span
                aria-hidden
                className="redacted-bar absolute inset-x-0 top-0 bottom-[2px] bg-paper-ink"
                style={{ "--word-index": i } as React.CSSProperties}
              />
            ) : null}
          </span>
        );
      })}
    </span>
  );
}
