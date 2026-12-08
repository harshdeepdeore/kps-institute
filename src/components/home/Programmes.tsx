import { home } from "@/content/home";
import { byLevel, type Level } from "@/content/programmes";
import { Media } from "@/components/ui/Media";
import { Arrow, SectionLabel } from "@/components/ui/primitives";
import { enquireFor } from "@/content/navigation";
import { claims } from "@/lib/claims";

const levelNote: Record<Level, string> = {
  Postgraduate: "Master’s degrees · 2 years",
  Undergraduate: "Bachelor’s degrees · 4 years",
};

/**
 * Programmes as a register: one ruled row per degree, the abbreviation set very large,
 * with facts and a photograph in fixed columns so the four rows read as one table.
 */
export function Programmes() {
  return (
    <section id="programmes" aria-labelledby="programmes-title" className="section-y bg-ivory">
      <div className="shell">
        <div className="grid-editorial gap-y-8">
          <div className="col-span-4 md:col-span-8 lg:col-span-7">
            <SectionLabel index="02">Academic programmes</SectionLabel>
            <h2 id="programmes-title" className="mt-10 text-h2 text-navy">
              {home.programmes.heading}
            </h2>
          </div>
          <p className="col-span-4 self-end border-l-2 border-gold pl-5 text-ink-muted md:col-span-6 lg:col-span-4 lg:col-start-9">
            {home.programmes.intro}
            {claims.intake && " Each has an intake of 120 students."}
            {claims.affiliation && ` ${claims.affiliation}.`}
          </p>
        </div>

        {(["Postgraduate", "Undergraduate"] as const).map((level) => (
          <div key={level} className="mt-12 md:mt-16 lg:mt-24">
            <p className="label flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1 border-b border-navy pb-3 text-navy">
              <span>{level}</span>
              <span className="text-ink-muted">{levelNote[level]}</span>
            </p>
            <ul>
              {byLevel(level).map((p) => (
                <li key={p.code} id={p.code.toLowerCase()} data-reveal className="group relative border-b border-line">
                  {/* Phones: code beside a square photograph, then text, then a full-width enquiry row. */}
                  <article className="grid-editorial gap-y-5 py-8 md:gap-y-6 md:py-10 lg:items-start lg:py-12">
                    <p
                      aria-hidden="true"
                      className="col-span-2 self-end font-serif text-register text-navy transition-colors duration-500 group-hover:text-gold-ink max-md:order-1 md:col-span-3 md:self-auto lg:col-span-3"
                    >
                      {p.code}
                    </p>

                    <div className="col-span-4 max-md:order-3 md:col-span-5 lg:col-span-4">
                      <h3 className="text-h3 text-navy">
                        {p.title} <span className="sr-only">({p.code})</span>
                      </h3>
                      <p className="mt-3 text-ink-muted md:mt-4">{p.summary}</p>
                      {p.specialisations.length > 0 && (
                        <details className="group/spec mt-5 border-y border-line md:hidden">
                          <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 [&::-webkit-details-marker]:hidden">
                            <span className="label text-gold-ink">Specialisations · {p.specialisations.length}</span>
                            <span aria-hidden="true" className="relative size-3 text-navy">
                              <span className="absolute top-1/2 left-0 h-px w-3 bg-current" />
                              <span className="absolute top-0 left-1/2 h-3 w-px bg-current transition-transform duration-300 group-open/spec:scale-y-0" />
                            </span>
                          </summary>
                          <ul className="pb-3 text-[0.95rem] text-ink">
                            {p.specialisations.map((s) => (
                              <li key={s} className="border-t border-line/70 py-2">
                                {s}
                              </li>
                            ))}
                          </ul>
                        </details>
                      )}
                      {p.specialisations.length > 0 && (
                        <div className="mt-6 max-md:hidden">
                          <p className="label text-gold-ink">Specialisations</p>
                          <ul className="mt-2 grid gap-x-6 text-[0.92rem] text-ink sm:grid-cols-2">
                            {p.specialisations.map((s) => (
                              <li key={s} className="border-b border-line/70 py-1.5">
                                {s}
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                      <dl className="mt-5 flex gap-10 text-[0.95rem] md:mt-6">
                        <div>
                          <dt className="label text-ink-muted">Duration</dt>
                          <dd className="mt-1 text-navy">{p.duration}</dd>
                        </div>
                        {claims.intake && (
                          <div>
                            <dt className="label text-ink-muted">Intake</dt>
                            <dd className="mt-1 text-navy">{p.intake} students</dd>
                          </div>
                        )}
                      </dl>
                    </div>

                    <div className="col-span-2 max-md:order-2 md:col-span-5 md:col-start-4 lg:col-span-4 lg:col-start-8">
                      <div className="overflow-hidden">
                        <div className="transition-transform duration-700 ease-(--ease-editorial) group-hover:scale-[1.03]">
                          <Media
                            id={p.media}
                            ratio="auto"
                            tag="bottom-left"
                            className="aspect-square md:aspect-4/3"
                            sizes="(min-width: 1024px) 30vw, (min-width: 768px) 60vw, 50vw"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="col-span-4 flex items-start justify-end max-md:order-4 md:col-span-8 md:max-lg:-mt-2 lg:col-span-1 lg:col-start-12">
                      <a
                        href={enquireFor(p.code)}
                        className="peer/enq group/enq inline-flex items-center gap-4 text-[0.95rem] font-medium text-navy focus-visible:outline-none max-md:w-full max-md:justify-between"
                      >
                        <span className="lg:sr-only">Enquire about {p.code}</span>
                        <span
                          aria-hidden="true"
                          className="flex size-12 items-center justify-center border border-navy/25 transition-colors duration-300 group-hover/enq:border-navy group-hover/enq:bg-navy group-hover/enq:text-paper"
                        >
                          <Arrow />
                        </span>
                      </a>
                    </div>
                  </article>
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 hidden outline-2 outline-offset-2 outline-gold-ink group-has-[a:focus-visible]:block"
                  />
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
