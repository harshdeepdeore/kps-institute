import { home } from "@/content/home";
import { SectionLabel, Star } from "@/components/ui/primitives";

const numerals = ["i", "ii", "iii"];

export function WhyKps() {
  const { why } = home;
  return (
    <section id="why-kps" aria-labelledby="why-title" className="section-y">
      <div className="shell grid-editorial gap-y-10 md:gap-y-14">
        {/* Pinned introduction */}
        <div className="col-span-4 md:col-span-8 lg:col-span-4">
          <div className="lg:sticky lg:top-32">
            <SectionLabel index="03">Why KPS</SectionLabel>
            <h2 id="why-title" className="mt-8 text-h2 text-navy md:mt-10">
              {why.heading}
            </h2>
            <p className="mt-6 max-w-[30em] text-ink-muted">{why.intro}</p>
          </div>
        </div>

        {/* Three pillars */}
        <ol className="col-span-4 md:col-span-8 lg:col-span-7 lg:col-start-6">
          {why.pillars.map((pillar, i) => (
            <li
              key={pillar.word}
              data-reveal
              className="grid grid-cols-[2.25rem_1fr] gap-x-3 border-t border-navy py-8 first:border-t-0 first:pt-0 md:grid-cols-[5rem_1fr] md:gap-x-4 md:py-10 lg:py-14 lg:first:pt-2"
            >
              <span className="pt-2 font-serif text-[1.1rem] text-gold-ink italic md:pt-3 md:text-[1.25rem]">{numerals[i]}.</span>
              <div>
                <p className="flex items-center gap-4 font-serif text-[clamp(2.5rem,1.9rem+3.6vw,5rem)] leading-none tracking-[-0.025em] text-navy">
                  {pillar.word}
                  <Star className="size-3 text-gold" />
                </p>
                <h3 className="mt-4 font-sans text-[1.05rem] font-medium text-ink md:mt-5 md:text-[1.1rem]">{pillar.title}</h3>
                <ul className="mt-4 border-t border-line md:mt-6">
                  {pillar.points.map((point) => (
                    <li key={point} className="border-b border-line py-3 text-[0.97rem] text-ink-muted md:py-3.5 md:text-[length:inherit]">
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
