import type { ElementType } from "react";

type SectionHeadingProps = {
  as?: "h1" | "h2" | "h3";
  className?: string;
  description?: string;
  editorialAccent?: string;
  eyebrow?: string;
  theme?: "light" | "dark";
  title: string;
};

export function SectionHeading({
  as = "h2",
  className = "",
  description,
  editorialAccent,
  eyebrow,
  theme = "light",
  title,
}: SectionHeadingProps) {
  const HeadingTag: ElementType = as;
  const isDark = theme === "dark";

  return (
    <div className={`max-w-4xl ${className}`}>
      {eyebrow ? (
        <p
          className={`text-[length:var(--type-label)] font-semibold tracking-[0.18em] uppercase ${
            isDark ? "text-copper" : "text-burgundy"
          }`}
        >
          {eyebrow}
        </p>
      ) : null}
      <HeadingTag
        className={`mt-4 text-[length:var(--type-h2)] leading-[var(--leading-heading)] font-medium tracking-[-0.045em] ${
          isDark ? "text-warm-white" : "text-ink"
        }`}
      >
        {title}
      </HeadingTag>
      {editorialAccent ? (
        <p
          className={`font-editorial mt-2 text-[clamp(2rem,4vw,4.25rem)] leading-none italic ${
            isDark ? "text-stone" : "text-copper"
          }`}
        >
          {editorialAccent}
        </p>
      ) : null}
      {description ? (
        <p
          className={`mt-6 max-w-2xl text-[length:var(--type-lead)] leading-[var(--leading-body)] ${
            isDark ? "text-white/65" : "text-muted"
          }`}
        >
          {description}
        </p>
      ) : null}
    </div>
  );
}
