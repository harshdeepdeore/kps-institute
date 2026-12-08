"use client";

import Link from "next/link";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { primaryNav, programmeAnchor, utilityNav, type NavGroup } from "@/content/navigation";
import { programmes } from "@/content/programmes";
import { institute, telHref } from "@/content/institute";
import { BrandMark } from "@/components/ui/BrandMark";
import { claims } from "@/lib/claims";
import { Arrow, ButtonLink } from "@/components/ui/primitives";

export function MainNav() {
  const [open, setOpen] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [sheetTop, setSheetTop] = useState(0);
  const headerRef = useRef<HTMLElement>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<number | undefined>(undefined);
  const baseId = useId();

  const close = useCallback(() => setOpen(null), []);

  // Condense the bar once the page has scrolled.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Escape + click-outside close the desktop panels.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        document.getElementById(`${baseId}-trigger-${open}`)?.focus();
        close();
      }
    };
    const onClick = (e: MouseEvent) => {
      if (!headerRef.current?.contains(e.target as Node)) close();
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [open, close, baseId]);

  // Mobile sheet: lock scroll, move focus into the sheet, close on Escape (focus returns to the button).
  useEffect(() => {
    const root = document.documentElement;
    if (!mobileOpen) {
      root.removeAttribute("data-menu-open");
      return;
    }
    root.setAttribute("data-menu-open", "");
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const frame = requestAnimationFrame(() => sheetRef.current?.querySelector<HTMLElement>("a, button")?.focus());
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setMobileOpen(false);
      menuButtonRef.current?.focus();
    };
    document.addEventListener("keydown", onKey);
    return () => {
      cancelAnimationFrame(frame);
      root.removeAttribute("data-menu-open");
      document.body.style.overflow = prev;
      document.removeEventListener("keydown", onKey);
    };
  }, [mobileOpen]);

  // Close the mobile sheet if the viewport grows to desktop.
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 64rem)");
    const onChange = () => mq.matches && setMobileOpen(false);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const hoverOpen = (label: string) => {
    window.clearTimeout(closeTimer.current);
    setOpen(label);
  };
  const hoverClose = () => {
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(close, 180);
  };

  return (
    <header
      ref={headerRef}
      className={`sticky top-0 z-50 border-b bg-paper transition-[border-color] duration-500 ${
        scrolled || open ? "border-line" : "border-transparent"
      }`}
    >
      <div
        className={`shell flex items-center justify-between gap-8 transition-[height] lg:gap-6 xl:gap-8 duration-500 ease-(--ease-editorial) ${
          scrolled ? "h-14 md:h-16" : "h-16 md:h-20 lg:h-24"
        }`}
      >
        <BrandMark compact={scrolled} />

        {/* Desktop */}
        <nav aria-label="Main" className="hidden h-full lg:block">
          <ul className="flex h-full items-center gap-1 xl:gap-2">
            {primaryNav.map((group) => {
              const hasPanel = group.links.length > 0;
              const isOpen = open === group.label;
              return (
                <li
                  key={group.label}
                  className="flex h-full items-center"
                  onPointerEnter={(e) => hasPanel && e.pointerType === "mouse" && hoverOpen(group.label)}
                  onPointerLeave={(e) => hasPanel && e.pointerType === "mouse" && hoverClose()}
                >
                  {hasPanel ? (
                    <button
                      id={`${baseId}-trigger-${group.label}`}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`${baseId}-panel-${group.label}`}
                      onClick={() => setOpen(isOpen ? null : group.label)}
                      className={`relative flex h-full items-center gap-1.5 px-2 text-[0.95rem] whitespace-nowrap transition-colors xl:px-3 ${
                        isOpen ? "text-navy" : "text-ink hover:text-navy"
                      }`}
                    >
                      {group.label}
                      <Chevron open={isOpen} />
                      <span
                        aria-hidden="true"
                        className={`absolute inset-x-2 bottom-0 h-0.5 origin-left bg-gold xl:inset-x-3 transition-transform duration-300 ${
                          isOpen ? "scale-x-100" : "scale-x-0"
                        }`}
                      />
                    </button>
                  ) : (
                    <Link
                      href={group.href}
                      className="flex h-full items-center px-2 text-[0.95rem] whitespace-nowrap text-ink transition-colors hover:text-navy xl:px-3"
                    >
                      {group.label}
                    </Link>
                  )}

                  {hasPanel && (
                    <div
                      id={`${baseId}-panel-${group.label}`}
                      hidden={!isOpen}
                      className="absolute inset-x-0 top-full border-y border-line bg-paper shadow-[0_24px_48px_-32px_rgb(20_43_69/0.35)]"
                    >
                      <Panel group={group} onNavigate={close} />
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <span className="hidden sm:block">
            <ButtonLink href="#enquire" className="min-h-11">
              Enquire
            </ButtonLink>
          </span>
          <button
            ref={menuButtonRef}
            type="button"
            className={`inline-flex min-h-11 items-center gap-3 border px-4 text-[0.95rem] transition-colors duration-300 lg:hidden ${
              mobileOpen ? "border-navy bg-navy text-paper" : "border-navy/25 text-navy"
            }`}
            aria-expanded={mobileOpen}
            aria-controls={`${baseId}-mobile`}
            onClick={() => {
              setSheetTop(headerRef.current?.getBoundingClientRect().bottom ?? 0);
              setMobileOpen((v) => !v);
            }}
          >
            {mobileOpen ? "Close" : "Menu"}
            <span aria-hidden="true" className="relative block h-2.5 w-4">
              <span
                className={`absolute left-0 h-px w-4 bg-current transition-transform duration-300 ${
                  mobileOpen ? "top-1.25 rotate-45" : "top-0"
                }`}
              />
              <span
                className={`absolute left-0 h-px w-4 bg-current transition-transform duration-300 ${
                  mobileOpen ? "top-1.25 -rotate-45" : "top-2.5"
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      {/* Mobile sheet */}
      <div
        ref={sheetRef}
        id={`${baseId}-mobile`}
        hidden={!mobileOpen}
        className="sheet-in fixed inset-x-0 bottom-0 overflow-y-auto overscroll-contain border-t border-line bg-paper lg:hidden"
        style={{ top: sheetTop }}
      >
        <MobileMenu onNavigate={() => setMobileOpen(false)} />
      </div>
    </header>
  );
}

function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 12 12"
      className={`size-2.5 transition-transform duration-300 ${open ? "rotate-180" : ""}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
    >
      <path d="m2 4 4 4 4-4" />
    </svg>
  );
}

/* ── Desktop panels ───────────────────────────────────────── */

function Panel({ group, onNavigate }: { group: NavGroup; onNavigate: () => void }) {
  return (
    <div className="shell grid-editorial py-10">
      <div className="col-span-3 flex flex-col justify-between gap-8 border-r border-line pr-8">
        <div>
          <p className="font-serif text-[2rem] leading-tight text-navy">{group.label}</p>
          {group.kind === "programmes" && claims.affiliation && (
            <p className="mt-3 text-[0.95rem] text-ink-muted">{claims.affiliation}.</p>
          )}
        </div>
        <Link
          href={group.href}
          onClick={onNavigate}
          className="group inline-flex items-center gap-2 text-[0.9rem] font-medium text-navy"
        >
          {group.kind === "programmes" ? "All programmes" : `${group.label} overview`}
          <Arrow className="transition-transform group-hover:translate-x-1" />
        </Link>
      </div>

      {group.kind === "programmes" ? (
        <div className="col-span-9 grid grid-cols-2 gap-x-10 pl-2">
          {(["Postgraduate", "Undergraduate"] as const).map((level) => (
            <div key={level}>
              <p className="label mb-4 text-gold-ink">{level}</p>
              <ul className="border-t border-line">
                {programmes
                  .filter((p) => p.level === level)
                  .map((p) => (
                    <li key={p.code} className="border-b border-line">
                      <Link
                        href={programmeAnchor(p.code)}
                        onClick={onNavigate}
                        className="group grid grid-cols-[5.5rem_1fr_auto] items-baseline gap-4 py-4"
                      >
                        <span className="font-serif text-[1.9rem] leading-none text-navy">{p.code}</span>
                        <span>
                          <span className="block text-[0.98rem] text-ink group-hover:text-navy">{p.title}</span>
                          <span className="mt-1 block text-[0.85rem] text-ink-muted">
                            {p.duration}
                            {claims.intake && ` · Intake ${p.intake}`}
                          </span>
                        </span>
                        <Arrow className="text-gold-ink transition-transform group-hover:translate-x-1" />
                      </Link>
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </div>
      ) : (
        <ul className="col-span-6 col-start-5 columns-2 gap-x-10">
          {group.links.map((l) => (
            <li key={l.href} className="break-inside-avoid border-b border-line">
              <Link
                href={l.href}
                onClick={onNavigate}
                className="group flex items-center justify-between gap-4 py-3.5 text-[1.02rem] text-ink hover:text-navy"
              >
                {l.label}
                <Arrow className="text-gold-ink opacity-0 transition-all group-hover:translate-x-1 group-hover:opacity-100" />
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/* ── Mobile menu ──────────────────────────────────────────── */

/**
 * The phone and tablet menu, set like a prospectus contents page: quick contact actions
 * first, then numbered sections; Academics opens to a ruled register of the four
 * programmes. The admissions button stays at the foot of the sheet.
 */
function MobileMenu({ onNavigate }: { onNavigate: () => void }) {
  const [expanded, setExpanded] = useState<string | null>(null);
  const id = useId();
  const { contact } = institute;

  const quick = [
    { label: "Call", value: "Admissions", href: telHref(contact.admissions[0]), external: false },
    { label: "WhatsApp", value: "Chat now", href: `https://wa.me/${contact.whatsapp}`, external: true },
    { label: "Email", value: "Write to us", href: `mailto:${contact.email}`, external: false },
  ];

  return (
    <nav aria-label="Main" className="flex min-h-full flex-col">
      <ul className="grid grid-cols-3 border-b border-line bg-ivory">
        {quick.map((q) => (
          <li key={q.label} className="border-r border-line last:border-r-0">
            <a
              href={q.href}
              {...(q.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="flex min-h-16 flex-col justify-center px-[clamp(1rem,4.2vw,1.5rem)] py-3"
            >
              <span className="label text-gold-ink">{q.label}</span>
              <span className="mt-1 text-[0.92rem] text-navy">{q.value}</span>
              {q.external && <span className="sr-only"> (opens in a new tab)</span>}
            </a>
          </li>
        ))}
      </ul>

      <ol className="shell pt-2">
        {primaryNav.map((group, i) => {
          const isOpen = expanded === group.label;
          const index = (
            <span className="label w-9 shrink-0 text-gold-ink tabular-nums">{String(i + 1).padStart(2, "0")}</span>
          );
          return (
            <li key={group.label} className="border-b border-line">
              {group.links.length ? (
                <>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`${id}-${group.label}`}
                    onClick={() => setExpanded(isOpen ? null : group.label)}
                    className="flex min-h-16 w-full items-center py-3 text-left"
                  >
                    {index}
                    <span className="flex-1 font-serif text-[1.6rem] leading-none text-navy">{group.label}</span>
                    <span aria-hidden="true" className="relative size-3.5 text-navy">
                      <span className="absolute top-1/2 left-0 h-px w-3.5 bg-current" />
                      <span
                        className={`absolute top-0 left-1/2 h-3.5 w-px bg-current transition-transform duration-300 ${
                          isOpen ? "scale-y-0" : ""
                        }`}
                      />
                    </span>
                  </button>

                  {group.kind === "programmes" ? (
                    <div id={`${id}-${group.label}`} hidden={!isOpen} className="pb-5 pl-9">
                      <ul className="grid grid-cols-2 border-t border-l border-line">
                        {programmes.map((p) => (
                          <li key={p.code} className="border-r border-b border-line">
                            <Link href={programmeAnchor(p.code)} onClick={onNavigate} className="block min-h-full p-3">
                              <span className="block font-serif text-[1.55rem] leading-none text-navy">{p.code}</span>
                              <span className="mt-2 block text-[0.8rem] leading-snug text-ink-muted">
                                {p.title.replace(/^(Master|Bachelor) of /, "")}
                              </span>
                              <span className="label mt-2 block text-gold-ink">{p.level === "Postgraduate" ? "PG" : "UG"} · {p.duration.split(" · ")[0]}</span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                      <Link
                        href={group.href}
                        onClick={onNavigate}
                        className="mt-3 inline-flex min-h-11 items-center gap-2 text-[0.92rem] font-medium text-navy"
                      >
                        All programmes <Arrow className="text-gold-ink" />
                      </Link>
                    </div>
                  ) : (
                    <ul id={`${id}-${group.label}`} hidden={!isOpen} className="pb-4 pl-9">
                      {group.links.map((l) => (
                        <li key={l.href}>
                          <Link
                            href={l.href}
                            onClick={onNavigate}
                            className="flex min-h-11 items-center justify-between gap-4 text-[1.02rem] text-ink"
                          >
                            {l.label}
                            <Arrow className="text-gold-ink" />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </>
              ) : (
                <Link href={group.href} onClick={onNavigate} className="flex min-h-16 items-center py-3">
                  {index}
                  <span className="font-serif text-[1.6rem] leading-none text-navy">{group.label}</span>
                </Link>
              )}
            </li>
          );
        })}
      </ol>

      <div className="shell mt-auto space-y-5 pt-10 pb-[calc(1.5rem+env(safe-area-inset-bottom))]">
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 text-[0.88rem] text-ink-muted">
          <span>Manjari Bk, Haveli, Pune</span>
          {utilityNav.map((l) => (
            <Link key={l.href} href={l.href} onClick={onNavigate} className="inline-flex min-h-11 items-center text-navy underline decoration-line underline-offset-4">
              {l.label}
            </Link>
          ))}
        </div>
        <ButtonLink href="#enquire" onClick={onNavigate} className="w-full">
          Admission enquiry
        </ButtonLink>
      </div>
    </nav>
  );
}
