import { home } from "@/content/home";
import { institute, telHref } from "@/content/institute";
import { SectionLabel, Star, TextLink } from "@/components/ui/primitives";

export function Careers() {
  const { careers } = home;
  const cell = institute.placementCell;
  return (
    <section id="careers" aria-labelledby="careers-title" className="on-navy section-y bg-navy text-paper">
      <div className="shell">
        <SectionLabel index="06" tone="dark">
          Careers & placements
        </SectionLabel>

        <div className="grid-editorial mt-8 gap-y-12 md:mt-12 md:gap-y-16 lg:mt-16">
          <div className="col-span-4 md:col-span-8 lg:col-span-5">
            <h2 id="careers-title" className="text-h2">
              {careers.heading}
            </h2>
            <p className="mt-6 max-w-[34em] text-on-navy-muted">{careers.intro}</p>

            <p className="label mt-10 text-gold md:mt-12">The Cell works towards</p>
            {/* Phones: a run-in serif list rather than seven ruled rows */}
            <ul className="mt-4 grid gap-x-8 max-sm:flex max-sm:flex-wrap max-sm:gap-x-3 max-sm:gap-y-2 sm:grid-cols-2">
              {careers.objectives.map((o) => (
                <li
                  key={o}
                  className="flex items-baseline gap-3 border-b border-line-dark py-2.5 text-[0.98rem] text-paper/90 max-sm:gap-3 max-sm:border-0 max-sm:py-0 max-sm:font-serif max-sm:text-[1.2rem] max-sm:leading-snug"
                >
                  <Star className="size-1.5 shrink-0 -translate-y-0.5 text-gold" />
                  {o}
                </li>
              ))}
            </ul>

            <div className="mt-12 border-t border-line-dark pt-8">
              <p className="font-serif text-[1.4rem]">{cell.name}</p>
              <dl className="mt-4 grid grid-cols-[auto_1fr] items-center gap-x-6 gap-y-1 text-[0.95rem] md:gap-y-2">
                <dt className="label text-on-navy-muted">Phone</dt>
                <dd className="tabular-nums">
                  <a href={telHref(cell.phone)} className="inline-flex min-h-11 items-center hover:text-gold lg:min-h-0">
                    {cell.phone}
                  </a>
                </dd>
                <dt className="label text-on-navy-muted">Email</dt>
                <dd className="min-w-0 break-words">
                  <a href={`mailto:${cell.email}`} className="inline-flex min-h-11 items-center hover:text-gold lg:min-h-0">
                    {cell.email}
                  </a>
                </dd>
              </dl>
              <TextLink href={`mailto:${cell.email}`} tone="dark" className="mt-8">
                Write to the Placement Cell
              </TextLink>
            </div>
          </div>

          <div className="col-span-4 md:col-span-8 lg:col-span-6 lg:col-start-7">
            <p className="label flex items-center justify-between border-b border-gold/50 pb-3 text-gold">
              <span>The training pathway</span>
              <span className="text-on-navy-muted">{careers.pathway.length} stages</span>
            </p>
            <ol>
              {careers.pathway.map((step, i) => (
                <li
                  key={step.title}
                  data-reveal
                  style={{ ["--reveal-delay" as string]: i * 60 }}
                  className="grid grid-cols-[2.75rem_1fr] gap-x-3 border-b border-line-dark py-4 md:grid-cols-[4.5rem_1fr_1fr] md:items-baseline md:gap-x-4 md:py-5"
                >
                  <span className="font-serif text-[1.35rem] leading-none text-gold tabular-nums md:text-[1.6rem]">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="font-serif text-[1.2rem] leading-snug md:text-[1.35rem]">{step.title}</span>
                  <span className="col-start-2 mt-1 text-[0.92rem] text-on-navy-muted md:col-start-3 md:mt-0">
                    {step.detail}
                  </span>
                </li>
              ))}
            </ol>
            <p className="mt-8 max-w-[36em] font-serif text-[1.1rem] text-on-navy-muted italic">{careers.note}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
