import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

/* ── Section label: "02 — Programmes" with a hairline running to the edge ── */
export function SectionLabel({
  index,
  children,
  tone = "light",
  className = "",
}: {
  index: string;
  children: ReactNode;
  tone?: "light" | "dark";
  className?: string;
}) {
  const dark = tone === "dark";
  return (
    <p className={`label flex items-center gap-4 ${dark ? "text-on-navy-muted" : "text-ink-muted"} ${className}`}>
      <span className={`tabular-nums ${dark ? "text-gold" : "text-gold-ink"}`}>{index}</span>
      <span>{children}</span>
      <span aria-hidden="true" className={`h-px flex-1 ${dark ? "bg-line-dark" : "bg-line"}`} />
    </p>
  );
}

/* ── Arrow glyph ── */
export function Arrow({ className = "", direction = "right" }: { className?: string; direction?: "right" | "up-right" | "down" }) {
  const rotate = direction === "up-right" ? "-rotate-45" : direction === "down" ? "rotate-90" : "";
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 20 20"
      className={`size-[1em] shrink-0 ${rotate} ${className}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
    >
      <path d="M3 10h13M11 4.5 16.5 10 11 15.5" strokeLinecap="square" />
    </svg>
  );
}

/* ── The four-point star from the KPS crest, used as a small gold device ── */
export function Star({ className = "" }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" className={className} fill="currentColor">
      <path d="M12 0c.6 6.2 5.8 11.4 12 12-6.2.6-11.4 5.8-12 12-.6-6.2-5.8-11.4-12-12C6.2 11.4 11.4 6.2 12 0Z" />
    </svg>
  );
}

/* ── Buttons ── */
type Variant = "solid" | "outline" | "solid-light" | "outline-light";

const variants: Record<Variant, string> = {
  solid: "bg-navy text-paper hover:bg-navy-deep",
  outline: "border border-navy/30 text-navy hover:border-navy hover:bg-navy hover:text-paper",
  "solid-light": "bg-paper text-navy hover:bg-ivory",
  "outline-light": "border border-paper/35 text-paper hover:border-paper hover:bg-paper hover:text-navy",
};

const buttonBase =
  "group inline-flex min-h-12 items-center justify-between gap-6 px-5 py-3 text-[0.95rem] font-medium tracking-[0.01em] transition-colors duration-300";

export function ButtonLink({
  variant = "solid",
  className = "",
  children,
  ...props
}: ComponentProps<typeof Link> & { variant?: Variant }) {
  return (
    <Link className={`${buttonBase} ${variants[variant]} ${className}`} {...props}>
      <span>{children}</span>
      <Arrow className="transition-transform duration-300 group-hover:translate-x-1" />
    </Link>
  );
}

/* ── Text link with an underline that draws in ── */
export function TextLink({
  className = "",
  children,
  tone = "light",
  ...props
}: ComponentProps<typeof Link> & { tone?: "light" | "dark" }) {
  return (
    <Link
      className={`group relative inline-flex items-center gap-3 border-b pb-1 text-[0.95rem] font-medium transition-colors duration-300 before:absolute before:inset-x-0 before:-top-2 before:-bottom-1.5 ${
        tone === "dark"
          ? "border-gold/60 text-paper hover:border-gold"
          : "border-navy/25 text-navy hover:border-navy"
      } ${className}`}
      {...props}
    >
      {children}
      <Arrow className="transition-transform duration-300 group-hover:translate-x-1" />
    </Link>
  );
}
