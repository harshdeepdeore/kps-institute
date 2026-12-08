import Image from "next/image";
import { home } from "@/content/home";
import { institute } from "@/content/institute";
import { claims } from "@/lib/claims";
import { Media } from "@/components/ui/Media";
import { SectionLabel } from "@/components/ui/primitives";

/**
 * Leadership as a letter: office-bearers set like a colophon on the left; on the right,
 * the President's message (verbatim extracts from kpsinstitute.org, signed there by name)
 * headed by his official portrait. The unsigned Director's message is not used.
 */
export function Leadership() {
  const { leadership } = home;
  const author = institute.officeBearers.find((o) => o.role === leadership.messageAuthor);
  const [lead, ...rest] = leadership.message;

  return (
    <section id="leadership" aria-labelledby="leadership-title" className="section-y bg-ivory">
      <div className="shell grid-editorial gap-y-12 md:gap-y-14">
        <div className="col-span-4 md:col-span-8 lg:col-span-4">
          <SectionLabel index="08">Leadership</SectionLabel>
          <h2 id="leadership-title" className="mt-8 text-h2 text-navy md:mt-10">
            {leadership.heading}
          </h2>

          <div className="mt-8 flex items-center gap-4 md:mt-10">
            <Image
              src={institute.logo.crest.src}
              width={institute.logo.crest.width}
              height={institute.logo.crest.height}
              alt=""
              className="h-14 w-auto"
            />
            <p className="text-[0.95rem] leading-snug text-ink">
              {institute.name}
              <br />
              <span className="text-ink-muted">{claims.trust ? `An institute of ${claims.trust}` : "Manjari Bk, Pune"}</span>
            </p>
          </div>

          <dl className="mt-8 border-t border-navy md:mt-10">
            {institute.officeBearers.map((o) => (
              <div key={o.role} id={o.anchor} className="grid grid-cols-[5.75rem_1fr] items-baseline gap-3 border-b border-line py-3.5 md:grid-cols-[6.5rem_1fr] md:py-4">
                <dt className="label text-gold-ink">{o.role}</dt>
                <dd className="font-serif text-[1.2rem] leading-snug text-navy">{o.name}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-4 text-[0.82rem] text-ink-muted">{leadership.note}</p>
        </div>

        <figure data-reveal className="col-span-4 md:col-span-8 lg:col-span-7 lg:col-start-6">
          <div className="flex items-end gap-6 border-b border-line pb-8 sm:gap-8">
            <div className="w-32 shrink-0 sm:w-36">
              <Media id="leadership.president" ratio="4/5" tag="none" sizes="9rem" />
            </div>
            <figcaption>
              <p className="label text-gold-ink">{leadership.messageSource}</p>
              <p className="mt-3 font-serif text-[1.45rem] leading-tight text-navy">{author?.name}</p>
              <p className="mt-1 text-[0.92rem] text-ink-muted">
                {author?.role}, {institute.name}
              </p>
            </figcaption>
          </div>

          <blockquote className="mt-8 md:mt-10">
            <span aria-hidden="true" className="block font-serif text-[5.5rem] leading-[0.5] text-gold">
              “
            </span>
            <p className="mt-5 font-serif text-statement text-navy">{lead}</p>
            {rest.map((para) => (
              <p key={para.slice(0, 24)} className="mt-6 max-w-[34em] text-lead text-ink-muted">
                {para}
              </p>
            ))}
          </blockquote>
        </figure>
      </div>
    </section>
  );
}
