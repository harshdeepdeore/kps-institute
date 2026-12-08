import Link from "next/link";
import { home } from "@/content/home";
import { programmes } from "@/content/programmes";
import { institute } from "@/content/institute";
import { programmeAnchor } from "@/content/navigation";
import { claims } from "@/lib/claims";
import { Media } from "@/components/ui/Media";
import { ButtonLink, Star, TextLink } from "@/components/ui/primitives";

type Credential = { term: string; value: string };

/**
 * Six cells, always. Regulatory items appear only once verified (src/lib/claims.ts);
 * until then, published non-regulatory facts fill their places so the band keeps its rhythm.
 */
const regulated: (Credential | null)[] = [
  claims.dteCode ? { term: "DTE Code", value: claims.dteCode } : null,
  claims.aicte ? { term: "Approval", value: claims.aicte } : null,
  claims.dte ? { term: "Recognition", value: claims.dte } : null,
  claims.affiliation ? { term: "Affiliation", value: "SPPU, Pune" } : null,
];
const intake: Credential | null = claims.intake ? { term: "Intake", value: "120 per programme" } : null;
const fallback: Credential[] = [
  { term: "Campus", value: "Manjari Bk, Pune" },
  { term: "Postgraduate", value: "MBA · MCA" },
  { term: "Undergraduate", value: "BBA · BCA" },
  { term: "Academic year", value: institute.admissions.session },
  { term: "Duration", value: "2 & 4 years" },
];
const verifiedItems = regulated.filter((c): c is Credential => c !== null);
const credentials: Credential[] = [
  { term: "Established", value: institute.established },
  ...verifiedItems,
  ...fallback.slice(0, 5 - verifiedItems.length - (intake ? 1 : 0)),
  ...(intake ? [intake] : []),
];

export function Hero() {
  const { hero } = home;
  return (
    <section aria-labelledby="hero-title" className="relative">
      <div className="shell grid-editorial lg:min-h-[min(calc(100svh-8.5rem),52rem)]">
        {/* ── Text ─────────────────────────────────────────── */}
        <div className="col-span-4 flex flex-col justify-center pt-7 pb-9 md:col-span-7 md:pt-10 md:pb-12 lg:col-span-6 lg:py-16 lg:pr-20 xl:pr-24">
          {/* Phones have no institutional strip above the header, so the name leads the hero */}
          <p className="label mb-2.5 text-navy md:hidden">{institute.name}</p>
          <ul className="label flex flex-wrap items-center gap-x-3 gap-y-2 text-ink-muted">
            {[...hero.eyebrow, ...(claims.affiliationShort ? [claims.affiliationShort] : [])].map((item, i) => (
              <li key={item} className="flex items-center gap-3">
                {i > 0 && <Star className="size-2 text-gold" />}
                {item}
              </li>
            ))}
          </ul>

          <h1
            id="hero-title"
            className="mt-5 font-serif text-[clamp(2.6rem,1.35rem+3.9vw,4.75rem)] leading-[1.02] tracking-[-0.022em] text-navy max-md:text-[clamp(2.3rem,1.15rem+5.6vw,3rem)] md:mt-7 lg:mt-9"
          >
            {hero.headline.lead} <em className="text-navy-soft max-md:block">{hero.headline.accent}</em>
          </h1>

          <p className="measure mt-5 text-lead text-ink-muted max-md:text-[1.06rem] md:mt-7">{hero.intro}</p>

          <div className="mt-7 flex flex-col items-start gap-6 xs:flex-row xs:items-center xs:gap-8 md:mt-9">
            <ButtonLink href={hero.primaryCta.href} className="min-w-60 max-sm:w-full">
              {hero.primaryCta.label}
            </ButtonLink>
            {/* On phones the programme register below the photograph does this job */}
            <TextLink href={hero.secondaryCta.href} className="max-sm:hidden">
              {hero.secondaryCta.label}
            </TextLink>
          </div>

          {/* Programme index */}
          <nav aria-label="Programmes" className="mt-12 border-t border-line pt-5 max-md:hidden lg:mt-14">
            <ul className="flex flex-wrap items-baseline">
              {programmes.map((p, i) => (
                <li key={p.code} className="flex items-baseline">
                  {i > 0 && <span aria-hidden="true" className="mx-4 h-5 w-px translate-y-1 bg-line sm:mx-6" />}
                  <Link href={programmeAnchor(p.code)} className="group relative flex items-baseline gap-2 before:absolute before:-inset-x-1 before:-inset-y-2.5">
                    <span className="font-serif text-[1.55rem] leading-none text-navy transition-colors group-hover:text-gold-ink">
                      {p.code}
                    </span>
                    <span className="sr-only">: {p.title}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* ── Layered image composition ─────────────────────── */}
        <div className="relative col-span-4 mb-14 md:col-span-8 md:mb-20 lg:col-span-6 lg:col-start-7 lg:mb-0">
          <div className="max-lg:bleed-x max-lg:px-0! lg:bleed-right lg:h-full">
            <Media
              id="hero.main"
              ratio="auto"
              preload
              tag="top-right"
              focus="54% 50%"
              sizes="(min-width: 1024px) 52vw, 100vw"
              className="aspect-4/3 md:aspect-16/10 lg:aspect-auto lg:h-full lg:min-h-[38rem]"
            />
          </div>

          {/* Inset photograph, framed in paper, overlapping the corner */}
          <div className="absolute right-0 -bottom-9 w-[36%] border-[5px] border-paper bg-paper sm:w-[34%] md:-bottom-14 md:border-[6px] md:right-8 lg:right-auto lg:bottom-10 lg:-left-14 lg:w-[clamp(12rem,34%,15rem)] lg:border-[10px] xl:-left-16">
            <Media id="hero.inset" ratio="4/5" sizes="(min-width: 1024px) 15rem, 40vw" tag="bottom-left" />
          </div>
        </div>

        {/* ── Phone programme register: the four degrees as a ruled index ── */}
        <nav aria-label="Programmes" className="col-span-4 pb-8 md:hidden">
          <p className="label flex justify-between border-b border-navy pb-2.5 text-ink-muted">
            <span>Programmes</span>
            <span>Four degrees</span>
          </p>
          <ul className="grid grid-cols-4">
            {programmes.map((p, i) => (
              <li key={p.code} className={i > 0 ? "border-l border-line" : ""}>
                <Link
                  href={programmeAnchor(p.code)}
                  className={`flex min-h-[4.75rem] flex-col justify-center py-3 ${i > 0 ? "pl-[clamp(0.5rem,3vw,0.9rem)]" : ""}`}
                >
                  <span className="font-serif text-[clamp(1.3rem,1rem+1.6vw,1.6rem)] leading-none text-navy">{p.code}</span>
                  <span className="mt-1.5 text-[0.75rem] leading-none text-ink-muted">
                    {p.level === "Postgraduate" ? "Master’s" : "Bachelor’s"}
                  </span>
                  <span className="sr-only">: {p.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {/* ── Credentials band ───────────────────────────────── */}
      <div className="border-y border-line">
        <dl className="shell grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6">
          {credentials.map((f) => (
            <div key={f.term} className="credential border-line py-4 md:py-5">
              <dt className="label text-ink-muted">{f.term}</dt>
              <dd className="mt-1.5 font-serif text-[1.12rem] leading-tight text-navy md:text-[1.25rem]">{f.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
