import { cn } from "@/lib/utils";

export function SectionHeading({
  eyebrow,
  eyebrowDot = "mint",
  title,
  description,
  align = "left",
  className,
  mode = "paper",
}: {
  eyebrow?: string;
  eyebrowDot?: "mint" | "amber";
  title: React.ReactNode;
  description?: string;
  align?: "center" | "left";
  className?: string;
  mode?: "paper" | "ink";
}) {
  const ink = mode === "ink";

  return (
    <div
      className={cn(
        "flex max-w-[34rem] flex-col",
        align === "center" ? "mx-auto items-center text-center" : "items-start text-left",
        className,
      )}
    >
      {eyebrow ? (
        <span
          className={cn(
            "eyebrow mb-4 inline-flex items-center gap-2",
            ink ? "text-ink-paper-soft" : "text-paper-ink-soft",
          )}
        >
          <span
            aria-hidden
            className={cn(
              "size-[6px] shrink-0 rounded-full",
              eyebrowDot === "amber" ? "bg-signal-amber" : "bg-signal-mint",
            )}
          />
          {eyebrow}
        </span>
      ) : null}
      <h2
        className={cn(
          "font-display text-balance text-[2rem] leading-[1.1] font-semibold tracking-[-0.02em] sm:text-[2.5rem] sm:leading-[1.08]",
          ink ? "text-ink-paper" : "text-paper-ink",
        )}
      >
        {title}
      </h2>
      {description ? (
        <p
          className={cn(
            "mt-4 max-w-[30rem] text-pretty text-[1.0625rem] leading-[1.6]",
            ink ? "text-ink-paper-soft" : "text-paper-ink-soft",
            align === "center" && "mx-auto",
          )}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
