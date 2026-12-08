"use client";

import { useEffect, useState } from "react";
import { institute, telHref } from "@/content/institute";
import { Arrow } from "@/components/ui/primitives";

/**
 * Phone-only admissions bar: Call, WhatsApp and Enquire, one thumb's reach away.
 * It appears once the hero's own call to action has scrolled away, and steps aside
 * while the enquiry section or the footer contacts are on screen (they offer the
 * same actions) and while the menu is open. Hidden from md up.
 */
export function MobileActionBar() {
  const [pastHero, setPastHero] = useState(false);
  const [covered, setCovered] = useState(false);

  useEffect(() => {
    const onScroll = () => setPastHero(window.scrollY > window.innerHeight * 0.8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const targets = ["enquire", "contact"].map((id) => document.getElementById(id)).filter(Boolean) as Element[];
    const visible = new Set<Element>();
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) visible.add(e.target);
          else visible.delete(e.target);
        }
        setCovered(visible.size > 0);
      },
      { rootMargin: "0px 0px -20% 0px" },
    );
    targets.forEach((t) => io.observe(t));

    return () => {
      window.removeEventListener("scroll", onScroll);
      io.disconnect();
    };
  }, []);

  const shown = pastHero && !covered;
  const phone = institute.contact.admissions[0];

  return (
    <div
      inert={!shown}
      aria-hidden={!shown}
      data-shown={shown || undefined}
      className="mobile-action-bar fixed inset-x-0 bottom-0 z-40 translate-y-full border-t border-navy/15 bg-paper pb-[env(safe-area-inset-bottom)] transition-transform duration-300 ease-(--ease-editorial) data-shown:translate-y-0 md:hidden motion-reduce:transition-none"
    >
      <nav aria-label="Admissions contact" className="grid h-14 grid-cols-[1fr_1fr_1.35fr] text-[0.88rem] font-medium">
        <a href={telHref(phone)} className="flex items-center justify-center gap-2 border-r border-line text-navy">
          <PhoneGlyph />
          Call
          <span className="sr-only"> the admissions office, {phone}</span>
        </a>
        <a
          href={`https://wa.me/${institute.contact.whatsapp}`}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center gap-2 text-navy"
        >
          <ChatGlyph />
          WhatsApp
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
        <a href="#enquire" className="flex items-center justify-between gap-3 bg-navy px-4 text-paper">
          Enquire
          <Arrow />
        </a>
      </nav>
    </div>
  );
}

function PhoneGlyph() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" className="size-4 text-gold-ink" fill="none" stroke="currentColor" strokeWidth="1.4">
      <path d="M6.5 2.5h-3v2.5c0 6.6 5.4 12 12 12h2.5v-3l-3.5-1.5-1.75 1.75a10 10 0 0 1-5-5L9.5 7.5 8 4Z" strokeLinejoin="round" />
    </svg>
  );
}

function ChatGlyph() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" className="size-4 text-gold-ink" fill="none" stroke="currentColor" strokeWidth="1.4">
      <path d="M3 16.5 4.2 13A7 7 0 1 1 7 15.8Z" strokeLinejoin="round" />
    </svg>
  );
}
