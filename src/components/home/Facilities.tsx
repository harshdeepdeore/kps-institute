import { home } from "@/content/home";
import { Media } from "@/components/ui/Media";
import { SectionLabel } from "@/components/ui/primitives";

/**
 * Facilities: the Institute's own list on the left as a numbered index, an asymmetric
 * photographic mosaic on the right (tall building view, two stacked frames, one wide frame).
 */
export function Facilities() {
  const { facilities } = home;
  const [building, labs, library, classrooms] = facilities.mosaic;

  return (
    <section id="facilities" aria-labelledby="facilities-title" className="section-y bg-mist">
      <div className="shell grid-editorial gap-y-10 md:gap-y-14">
        {/* Index column */}
        <div className="col-span-4 md:col-span-8 lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <SectionLabel index="05">Infrastructure & facilities</SectionLabel>
            <h2 id="facilities-title" className="mt-8 text-h2 text-navy md:mt-10">
              {facilities.heading}
            </h2>
            <p className="mt-6 text-ink-muted">{facilities.intro}</p>

            <ol className="mt-8 border-t border-navy md:mt-10 md:columns-2 md:gap-10 lg:columns-1">
              {facilities.list.map((item, i) => (
                <li
                  key={item}
                  className="grid break-inside-avoid grid-cols-[2.25rem_1fr] items-baseline border-b border-line py-2.5 text-[0.96rem] text-ink md:py-3 md:text-[0.98rem]"
                >
                  <span className="label text-gold-ink tabular-nums">{String(i + 1).padStart(2, "0")}</span>
                  {item}
                </li>
              ))}
            </ol>
            <p className="mt-4 text-[0.82rem] text-ink-muted">
              As listed by the Institute. Photographs marked “Representative Image” are licensed stock, not KPS
              facilities.
            </p>
          </div>
        </div>

        {/* Mosaic */}
        <div className="col-span-4 grid grid-cols-6 gap-3 md:col-span-8 md:gap-5 lg:col-span-7 lg:col-start-6">
          <figure data-reveal className="col-span-6 flex flex-col sm:col-span-3 sm:row-span-2">
            <Media id={building.media} ratio="auto" tag="top-left" className="aspect-4/3 sm:aspect-auto sm:min-h-[22rem] sm:flex-1" sizes="(min-width: 1024px) 28vw, (min-width: 640px) 48vw, 100vw" />
            <Caption title={building.title} note={building.note} />
          </figure>
          <figure data-reveal style={{ ["--reveal-delay" as string]: 100 }} className="col-span-3">
            <Media id={labs.media} ratio="4/3" sizes="(min-width: 1024px) 28vw, 48vw" />
            <Caption title={labs.title} note={labs.note} />
          </figure>
          <figure data-reveal style={{ ["--reveal-delay" as string]: 180 }} className="col-span-3">
            <Media id={library.media} ratio="4/3" sizes="(min-width: 1024px) 28vw, 48vw" />
            <Caption title={library.title} note={library.note} />
          </figure>
          <figure data-reveal className="col-span-6 mt-2">
            <Media id={classrooms.media} ratio="21/9" sizes="(min-width: 1024px) 56vw, 100vw" />
            <Caption title={classrooms.title} note={classrooms.note} />
          </figure>
        </div>
      </div>
    </section>
  );
}

function Caption({ title, note }: { title: string; note: string }) {
  return (
    <figcaption className="mt-3 flex flex-wrap items-baseline justify-between gap-x-4 border-t border-line pt-3">
      <span className="font-serif text-[1.15rem] leading-tight text-navy">{title}</span>
      <span className="text-[0.82rem] text-ink-muted">{note}</span>
    </figcaption>
  );
}
