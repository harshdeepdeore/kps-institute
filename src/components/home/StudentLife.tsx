import { home } from "@/content/home";
import { Media } from "@/components/ui/Media";
import { SectionLabel, Star, TextLink } from "@/components/ui/primitives";

/**
 * Student life: a staggered photographic collage set against a narrow text column.
 * Clubs and activities appear only once home.life.confirmed is true; until then the
 * section makes no claims about specific clubs, festivals, NSS or sports programmes.
 */
export function StudentLife() {
  const { life } = home;
  return (
    <section id="campus-life" aria-labelledby="life-title" className="section-y">
      <div className="shell grid-editorial gap-y-10 md:gap-y-14">
        <div className="col-span-4 md:col-span-8 lg:order-2 lg:col-span-4 lg:col-start-9 lg:self-center">
          <SectionLabel index="07">Student life</SectionLabel>
          <h2 id="life-title" className="mt-8 text-h2 text-navy md:mt-10">
            {life.heading}
          </h2>
          <p className="mt-6 text-ink-muted">{life.intro}</p>

          {life.confirmed ? (
            <>
              <dl className="mt-10 border-t border-navy">
                {life.themes.map((c) => (
                  <div key={c.title} className="grid grid-cols-[6.5rem_1fr] gap-4 border-b border-line py-3.5">
                    <dt className="font-serif text-[1.15rem] text-navy">{c.title}</dt>
                    <dd className="text-[0.95rem] text-ink-muted">{c.detail}</dd>
                  </div>
                ))}
              </dl>
              <p className="label mt-10 text-gold-ink">Clubs at KPS</p>
              <ul className="mt-3 flex flex-wrap gap-x-2.5 gap-y-1 text-[0.98rem] text-ink">
                {life.clubs.map((club, i) => (
                  <li key={club} className="flex items-center gap-2.5">
                    {i > 0 && <Star className="size-1.5 text-gold" />}
                    {club}
                  </li>
                ))}
              </ul>
            </>
          ) : (
            <div className="mt-8 border-t border-navy pt-6 md:mt-10">
              <p className="font-serif text-[1.25rem] leading-snug text-navy">
                Want to know how student activities will run in your year?
              </p>
              <p className="mt-3 text-[0.95rem] text-ink-muted">
                The admissions office can tell you which clubs and activities are planned for the coming intake.
              </p>
              <TextLink href="#enquire" className="mt-6">
                Ask the admissions office
              </TextLink>
            </div>
          )}
        </div>

        {/* Staggered collage. Phones: a portrait and a square side by side, bottom-aligned, over a
            full-width group photograph; no overlaps, so every disclosure tag stays visible. */}
        <div className="col-span-4 grid grid-cols-6 gap-3 md:col-span-8 md:gap-6 lg:order-1 lg:col-span-7">
          <div data-reveal className="col-span-3 max-md:order-1">
            <Media id="life.one" sizes="(min-width: 1024px) 28vw, (min-width: 768px) 45vw, 50vw" />
          </div>
          <div
            data-reveal
            style={{ ["--reveal-delay" as string]: 120 }}
            className="col-span-6 max-md:order-3 md:col-span-3 md:col-start-4 md:mt-32"
          >
            <Media id="life.two" sizes="(min-width: 1024px) 28vw, (min-width: 768px) 45vw, 100vw" />
          </div>
          <div
            data-reveal
            style={{ ["--reveal-delay" as string]: 200 }}
            className="col-span-3 self-end max-md:order-2 md:col-span-2 md:col-start-2 md:-mt-24 md:self-auto"
          >
            <Media id="life.three" sizes="(min-width: 1024px) 18vw, (min-width: 768px) 30vw, 50vw" />
          </div>
        </div>
      </div>
    </section>
  );
}
