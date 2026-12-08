import type { ReactNode } from "react";

type SectionHeadingProps = {
  id?: string;
  title: string;
  eyebrow?: string;
  subtitle?: ReactNode;
  action?: ReactNode;
  light?: boolean;
};

export function SectionHeading({
  id,
  title,
  eyebrow,
  subtitle,
  action,
  light = false,
}: SectionHeadingProps) {
  return (
    <div className="mb-[36px] md:mb-[48px]">
      {eyebrow ? (
        <p
          dir="ltr"
          className="font-latin mb-2 inline-block text-[0.75rem] font-normal text-[var(--gold)]"
        >
          {eyebrow}
        </p>
      ) : null}

      <div className="flex items-center gap-5">
        <h2
          id={id}
          className={`shrink-0 scroll-mt-[96px] text-[clamp(1.5rem,2.6vw,2.25rem)] font-bold leading-[1.15] ${
            light ? "text-[var(--paper)]" : "text-[var(--ink)]"
          }`}
        >
          {title}
        </h2>

        <span
          aria-hidden="true"
          className={`h-px flex-1 ${
            light ? "bg-[var(--gold)]/40" : "bg-[var(--line)]"
          }`}
        />

        {action ? <div className="shrink-0">{action}</div> : null}
      </div>

      {subtitle ? (
        <div
          className={`mt-3 text-[0.875rem] ${
            light ? "text-[var(--paper)]/80" : "text-[var(--muted)]"
          }`}
        >
          {subtitle}
        </div>
      ) : null}
    </div>
  );
}
