import { home } from "@/content/home";
import { Media } from "@/components/ui/Media";
import { SectionLabel } from "@/components/ui/primitives";

export function LearningExperience() {
  const { learning } = home;
  return (
    <section id="learning" aria-labelledby="learning-title" className="pb-[clamp(4.5rem,3rem+6vw,9rem)]">
      {/* Full-bleed image with an inset title block */}
      <div className="relative">
        <Media
          id="learning.wide"
          ratio="auto"
          tag="top-right"
          focus="50% 45%"
          sizes="100vw"
          className="aspect-4/3 md:aspect-21/9 md:max-h-[44rem] md:w-full"
        />
        <div className="shell md:absolute md:inset-x-0 md:bottom-0">
          <div className="bg-paper pt-8 md:w-[min(36rem,60%)] md:px-10 md:pt-10 lg:px-12 lg:pt-12 max-md:bleed-x">
            <SectionLabel index="04">Learning experience</SectionLabel>
            <h2 id="learning-title" className="mt-6 text-h2 text-navy md:mt-8">
              {learning.heading}
            </h2>
          </div>
        </div>
      </div>

      <div className="shell grid-editorial mt-10 gap-y-10 md:mt-16 md:gap-y-14 lg:mt-20">
        <blockquote
          data-reveal
          className="col-span-4 border-l-2 border-gold pl-6 md:col-span-8 lg:col-span-6 lg:pl-10"
        >
          <p className="font-serif text-statement text-navy italic">“{learning.quote}”</p>
          <footer className="label mt-6 text-ink-muted">{learning.quoteSource}</footer>
        </blockquote>

        <div data-reveal className="col-span-4 md:col-span-8 lg:col-span-5 lg:col-start-8">
          <p>{learning.body}</p>
          <dl className="mt-8 grid grid-cols-2 gap-x-5 md:mt-10 md:gap-x-8">
            {learning.modes.map((m) => (
              <div key={m.title} className="border-t border-line py-5">
                <dt className="font-serif text-[1.15rem] leading-snug text-navy md:text-[1.3rem]">{m.title}</dt>
                <dd className="mt-1.5 text-[0.88rem] text-ink-muted md:text-[0.95rem]">{m.detail}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Offset image pair */}
        {/* Phones: the pair sits side by side, the second dropped to stagger them */}
        <div className="col-span-2 md:col-span-3 lg:col-span-4 lg:col-start-2">
          <Media id="learning.detail" focus="35% 45%" sizes="(min-width: 1024px) 30vw, (min-width: 768px) 38vw, 50vw" />
        </div>
        <div className="col-span-2 mt-16 md:col-span-5 md:mt-24 lg:col-span-6 lg:col-start-7 lg:mt-40">
          <Media
            id="learning.secondary"
            ratio="auto"
            className="aspect-4/5 md:aspect-3/2"
            sizes="(min-width: 1024px) 45vw, (min-width: 768px) 60vw, 50vw"
          />
        </div>
      </div>
    </section>
  );
}
