import Link from "next/link";
import { home } from "@/content/home";
import { institute, telHref } from "@/content/institute";
import { programmes } from "@/content/programmes";
import { routes } from "@/content/navigation";
import { claims } from "@/lib/claims";
import { Arrow, SectionLabel } from "@/components/ui/primitives";
import { EnquiryForm } from "./EnquiryForm";

export function Admissions() {
  const { admissions } = home;
  const { contact } = institute;
  const rows = [
    {
      term: "Call",
      value: (
        <span className="flex flex-col tabular-nums">
          {contact.admissions.map((p) => (
            <a key={p} href={telHref(p)} className="inline-flex min-h-11 items-center hover:text-gold lg:min-h-0">
              {p}
            </a>
          ))}
        </span>
      ),
    },
    {
      term: "WhatsApp",
      value: (
        <a href={`https://wa.me/${contact.whatsapp}`} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center hover:text-gold lg:min-h-0">
          Chat with admissions<span className="sr-only"> (opens WhatsApp in a new tab)</span>
        </a>
      ),
    },
    {
      term: "Email",
      value: (
        <a href={`mailto:${contact.email}`} className="inline-flex min-h-11 items-center break-all hover:text-gold lg:min-h-0">
          {contact.email}
        </a>
      ),
    },
    ...(claims.dteCode ? [{ term: "DTE Code", value: <span className="tabular-nums">{claims.dteCode}</span> }] : []),
  ];

  return (
    <section
      id="enquire"
      aria-labelledby="enquire-title"
      className="lg:bg-[linear-gradient(90deg,var(--color-navy)_50%,var(--color-paper)_50%)]"
    >
      {/* Targets for "Enquire about MBA" etc.; EnquiryForm preselects the programme. */}
      {programmes.map((p) => (
        <span key={p.code} id={`enquire-${p.code.toLowerCase()}`} aria-hidden="true" />
      ))}
      <div className="shell grid-editorial">
        <div className="on-navy col-span-4 bg-navy py-12 text-paper max-lg:bleed-x md:py-16 md:col-span-8 lg:col-span-5 lg:py-28 lg:pr-10">
          <SectionLabel index="10" tone="dark">
            Admissions
          </SectionLabel>
          <h2 id="enquire-title" className="mt-8 text-h2 md:mt-10">
            {admissions.heading}
          </h2>
          <p className="mt-6 max-w-[30em] text-on-navy-muted">{admissions.intro}</p>

          <dl className="mt-8 border-t border-line-dark text-[0.98rem] md:mt-12">
            {rows.map((r) => (
              <div key={r.term} className="grid grid-cols-[6rem_1fr] items-start gap-4 border-b border-line-dark py-2 md:grid-cols-[7rem_1fr] lg:py-4">
                <dt className="label pt-3.5 text-on-navy-muted lg:pt-1">{r.term}</dt>
                <dd>{r.value}</dd>
              </div>
            ))}
          </dl>

          <Link href={routes.news} className="group mt-8 inline-flex min-h-11 items-center gap-3 text-[0.95rem] text-gold md:mt-10 lg:min-h-0">
            Latest admission notices
            <Arrow className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>

        <div className="col-span-4 py-12 md:col-span-8 md:py-16 lg:col-span-6 lg:col-start-7 lg:py-28">
          <EnquiryForm />
        </div>
      </div>
    </section>
  );
}
