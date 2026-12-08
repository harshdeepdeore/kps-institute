import Link from "next/link";
import { institute, telHref } from "@/content/institute";
import { claims } from "@/lib/claims";
import { utilityNav } from "@/content/navigation";
import { Arrow, Star } from "@/components/ui/primitives";
import { MainNav } from "./MainNav";

/**
 * Institutional bar + sticky main navigation.
 * The bar carries only confirmed facts: the DTE code and affiliation appear once verified (src/lib/claims.ts). An "admissions open" message appears only while
 * institute.admissions.open is true (set it once the admissions office confirms an intake).
 */
export function SiteHeader() {
  const { admissions, contact } = institute;
  return (
    <>
      <div className="on-navy bg-navy text-paper max-md:hidden">
        <div className="shell flex min-h-10 items-center justify-between gap-6 py-2 text-[0.8125rem]">
          {admissions.open ? (
            <Link href="#enquire" className="group inline-flex items-center gap-3">
              <span className="label whitespace-nowrap text-gold">Admissions open</span>
              <span className="hidden text-paper/90 sm:inline">
                {admissions.session} · MBA · MCA · BBA · BCA
              </span>
              <Arrow className="text-gold transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          ) : (
            <p className="flex min-w-0 items-center gap-3 text-paper/85">
              <span className="label whitespace-nowrap text-gold">Est. {institute.established}</span>
              <Star className="size-1.5 shrink-0 text-gold" />
              {claims.dteCode ? (
                <span className="whitespace-nowrap">DTE Code {claims.dteCode}</span>
              ) : (
                <span className="whitespace-nowrap">Manjari Bk, {institute.city}</span>
              )}
              {claims.affiliation && (
                <>
                  <Star className="hidden size-1.5 shrink-0 text-gold sm:block" />
                  <span className="hidden truncate sm:inline">{claims.affiliation}</span>
                </>
              )}
            </p>
          )}
          <nav aria-label="Utility" className="hidden items-center gap-6 whitespace-nowrap text-paper/80 lg:flex">
            {utilityNav.map((l) => (
              <Link key={l.href} href={l.href} className="transition-colors hover:text-paper">
                {l.label}
              </Link>
            ))}
            <a href={telHref(contact.admissions[0])} className="tabular-nums transition-colors hover:text-paper">
              {contact.admissions[0]}
            </a>
          </nav>
        </div>
      </div>
      <MainNav />
    </>
  );
}
