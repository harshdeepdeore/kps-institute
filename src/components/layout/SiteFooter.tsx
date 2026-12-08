import Link from "next/link";
import { institute, telHref } from "@/content/institute";
import { footerNav, legalNav } from "@/content/navigation";
import { BrandMark } from "@/components/ui/BrandMark";
import { Arrow, Star } from "@/components/ui/primitives";
import { stockCredits } from "@/content/media";
import { claims, statutoryLine } from "@/lib/claims";

export function SiteFooter() {
  const { contact, address, motto, social } = institute;
  const year = new Date().getFullYear();

  return (
    <footer id="contact" className="on-navy bg-navy-deep text-paper">
      {/* Motto band */}
      <div className="border-b border-line-dark">
        <div className="shell flex flex-col gap-6 py-12 md:flex-row md:items-end md:justify-between lg:py-16">
          <p className="font-serif text-[clamp(2.2rem,1.4rem+3.6vw,4.5rem)] leading-none tracking-[-0.02em]">
            {motto.map((word, i) => (
              <span key={word}>
                {word}
                {i < motto.length - 1 && <Star className="mx-[0.35em] inline-block size-[0.22em] align-middle text-gold" />}
              </span>
            ))}
          </p>
          <p className="label max-w-xs text-on-navy-muted">The motto on the KPS crest</p>
        </div>
      </div>

      <div className="shell grid-editorial gap-y-10 py-12 md:gap-y-12 md:py-14 lg:py-20">
        {/* Identity + contact */}
        <div className="col-span-4 md:col-span-8 lg:col-span-4">
          <BrandMark tone="dark" size="lg" />
          <address className="mt-8 not-italic text-[0.98rem] leading-relaxed text-paper/85">
            {address.street}
            <br />
            {address.locality}, {address.city} {address.postalCode}
            <br />
            {address.region}, India
          </address>
          <a
            href={institute.mapUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-2 inline-flex min-h-11 items-center gap-2 text-[0.9rem] text-gold lg:mt-4 lg:min-h-0"
          >
            View on Google Maps
            <Arrow direction="up-right" className="transition-transform group-hover:-translate-y-0.5" />
            <span className="sr-only">(opens in a new tab)</span>
          </a>

          <dl className="mt-8 grid grid-cols-[auto_1fr] items-start gap-x-6 text-[0.95rem] lg:gap-y-2">
            <dt className="label pt-3.5 text-on-navy-muted lg:pt-1">Admissions</dt>
            <dd className="flex flex-col tabular-nums">
              {contact.admissions.map((p) => (
                <a key={p} href={telHref(p)} className="inline-flex min-h-11 items-center hover:text-gold lg:min-h-0">
                  {p}
                </a>
              ))}
            </dd>
            <dt className="label pt-3.5 text-on-navy-muted lg:pt-1">Placements</dt>
            <dd className="tabular-nums">
              <a href={telHref(institute.placementCell.phone)} className="inline-flex min-h-11 items-center hover:text-gold lg:min-h-0">
                {institute.placementCell.phone}
              </a>
            </dd>
            <dt className="label pt-3.5 text-on-navy-muted lg:pt-1">Email</dt>
            <dd className="flex flex-col">
              <a href={`mailto:${contact.email}`} className="inline-flex min-h-11 items-center hover:text-gold lg:min-h-0">
                {contact.email}
              </a>
              <a href={`mailto:${contact.generalEmail}`} className="inline-flex min-h-11 items-center hover:text-gold lg:min-h-0">
                {contact.generalEmail}
              </a>
            </dd>
          </dl>
        </div>

        {/* Link columns */}
        {footerNav.map((col) => (
          <nav
            key={col.heading}
            aria-label={col.heading}
            className="col-span-2 md:col-span-4 lg:col-span-2"
          >
            <p className="label mb-5 text-gold">{col.heading}</p>
            <ul className="text-[0.95rem] text-paper/85 lg:space-y-2.5">
              {col.links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="inline-flex min-h-11 items-center py-1.5 leading-snug transition-colors hover:text-paper hover:underline hover:decoration-gold hover:underline-offset-4 lg:min-h-0 lg:py-0 lg:leading-[inherit]">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}

        {/* Admission prompt */}
        <div className="col-span-2 md:col-span-8 lg:col-span-2">
          <p className="label mb-5 text-gold">Next step</p>
          <Link href="#enquire" className="group inline-flex min-h-11 items-center gap-3 border-b border-gold/60 pb-1 text-[0.98rem] hover:border-gold lg:min-h-0">
            Enquire now
            <Arrow className="transition-transform group-hover:translate-x-1" />
          </Link>
          {social.length > 0 && (
            <ul className="mt-8 flex gap-5 text-[0.9rem] text-paper/80">
              {social.map((s) => (
                <li key={s.href}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="hover:text-paper">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      {/* Statutory line */}
      <div className="border-t border-line-dark">
        <div className="shell flex flex-col gap-4 py-6 text-[0.82rem] text-on-navy-muted lg:flex-row lg:items-center lg:justify-between">
          <p>
            {statutoryLine()}
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {legalNav.map((l) =>
              l.external ? (
                <a key={l.href} href={l.href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center hover:text-paper lg:min-h-0">
                  {l.label}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              ) : (
                <Link key={l.href} href={l.href} className="hover:text-paper">
                  {l.label}
                </Link>
              ),
            )}
            <span>
              © {year} {claims.trust ?? institute.name}
            </span>
          </div>
        </div>
      </div>

      {/* Photography disclosure and credits */}
      <div className="border-t border-line-dark">
        <details className="shell group py-5 text-[0.8rem] text-on-navy-muted">
          <summary className="flex cursor-pointer list-none items-center gap-3 marker:hidden hover:text-paper max-md:flex-wrap">
            <span className="label flex min-h-11 items-center text-gold md:min-h-0">Photography</span>
            <span className="max-md:order-3 max-md:basis-full">
              Images marked “Representative Image” are licensed stock photographs and do not show KPS students, staff
              or facilities. Building images are architectural visualisations.
            </span>
            <span aria-hidden="true" className="ml-auto shrink-0 transition-transform group-open:rotate-45">
              +
            </span>
          </summary>
          <ul className="mt-4 grid gap-x-8 gap-y-1.5 sm:grid-cols-2 lg:grid-cols-3">
            {stockCredits().map((c) => (
              <li key={c.source}>
                {c.subject}:{" "}
                <a href={c.source} target="_blank" rel="noopener noreferrer" className="underline decoration-line-dark underline-offset-2 hover:text-paper">
                  {c.creator}
                </a>{" "}
                ({c.license})
              </li>
            ))}
          </ul>
        </details>
      </div>
    </footer>
  );
}
