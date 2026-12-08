import { home } from "@/content/home";
import { institute } from "@/content/institute";
import { Media } from "@/components/ui/Media";
import { SectionLabel } from "@/components/ui/primitives";

/**
 * About: a full-measure statement, then an aerial view bleeding off the left edge,
 * set against the body copy and the Institute's vision.
 */
export function AboutIntro() {
  const { about } = home;
  return (
    <section id="about" aria-labelledby="about-title" className="section-y max-md:pb-0">
      <div className="shell">
        <SectionLabel index="01">The Institute</SectionLabel>

        <h2 id="about-title" data-reveal className="mt-8 max-w-[22em] text-statement text-navy md:mt-12 lg:mt-16">
          {about.statement}
        </h2>

        <div className="grid-editorial mt-10 gap-y-10 md:mt-14 md:gap-y-12 lg:mt-20">
          <figure data-reveal className="col-span-4 md:col-span-8 lg:col-span-7">
            <div className="max-lg:bleed-x max-lg:px-0! lg:bleed-left">
              <Media id="about.campus" ratio="3/2" tag="none" sizes="(min-width: 1024px) 60vw, 100vw" />
            </div>
            <figcaption className="mt-3 flex items-start justify-between gap-6 text-[0.82rem] text-ink-muted md:mt-4 md:text-[0.88rem]">
              <span>Campus at Manjari (Bk), Haveli, Pune. Architectural Visualisation published by the Institute.</span>
            </figcaption>
          </figure>

          <div
            data-reveal
            style={{ ["--reveal-delay" as string]: 120 }}
            className="col-span-4 flex flex-col gap-6 md:col-span-6 lg:col-span-4 lg:col-start-9 lg:pt-2"
          >
            {about.body.map((para, i) => (
              <p key={para.slice(0, 24)} className={i === 0 ? "max-md:text-[1.12rem] max-md:leading-relaxed max-md:text-navy" : ""}>
                {para}
              </p>
            ))}
            {/* Phones: the vision closes the section as a full-width navy panel */}
            <div
              id="vision"
              className="mt-4 border-t border-navy pt-6 max-md:bleed-x max-md:mt-6 max-md:border-t-0 max-md:bg-navy max-md:py-10"
            >
              <p className="label text-gold-ink max-md:text-gold">Vision</p>
              <p className="mt-3 font-serif text-[1.3rem] leading-snug text-navy italic max-md:text-[1.4rem] max-md:text-paper">{institute.vision}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
