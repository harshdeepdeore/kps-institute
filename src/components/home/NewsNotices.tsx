import { home } from "@/content/home";
import { formatDate, news } from "@/content/news";
import { Media } from "@/components/ui/Media";
import { Arrow, SectionLabel } from "@/components/ui/primitives";

/**
 * News & notices as a dated ledger. Archived notices stay visible with their date
 * and an "Archived" marker, so past admissions schedules are never read as current.
 */
export function NewsNotices() {
  const items = news.slice(0, 4);
  return (
    <section id="news" aria-labelledby="news-title" className="section-y">
      <div className="shell grid-editorial gap-y-10 md:gap-y-12">
        <div className="col-span-4 md:col-span-8 lg:col-span-4">
          <SectionLabel index="09">Notices</SectionLabel>
          <h2 id="news-title" className="mt-8 text-h2 text-navy md:mt-10">
            {home.news.heading}
          </h2>
          <p className="mt-6 max-w-[24em] text-[0.95rem] text-ink-muted">
            Official notices from the Institute, newest first. Past notices are marked as archived.
          </p>
        </div>

        <ol className="col-span-4 border-t border-navy md:col-span-8 lg:col-span-7 lg:col-start-6">
          {items.length === 0 && (
            <li className="py-10 text-ink-muted">Notices and event announcements will appear here.</li>
          )}
          {items.map((item) => {
            const d = formatDate(item.date);
            return (
              <li key={item.title} data-reveal className="group relative border-b border-line">
                <article className="grid grid-cols-[4rem_1fr] gap-x-4 gap-y-6 py-8 md:grid-cols-[6rem_1fr_11rem] md:gap-x-6 lg:py-10">
                  <time dateTime={item.date} className="flex flex-col">
                    <span className="font-serif text-[2.75rem] leading-none text-navy tabular-nums">{d.day}</span>
                    <span className="label mt-2 text-ink-muted">
                      {d.month} {d.year}
                    </span>
                  </time>
                  <div>
                    <p className="label flex flex-wrap items-center gap-3">
                      <span className="text-gold-ink">{item.category}</span>
                      {item.archived && (
                        <span className="border border-line px-2 py-0.5 text-[0.65rem] text-ink-muted">Archived</span>
                      )}
                    </p>
                    <h3 className="mt-3 font-serif text-[clamp(1.35rem,1.15rem+0.8vw,1.8rem)] leading-snug text-navy">
                      {item.title}
                    </h3>
                    {item.summary && <p className="mt-3 max-w-[36em] text-ink-muted">{item.summary}</p>}
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-4 inline-flex min-h-11 items-center gap-2 border-b border-navy/25 text-[0.92rem] font-medium text-navy transition-colors after:absolute after:inset-0 hover:border-navy md:mt-5 lg:min-h-0 md:pb-0.5"
                    >
                      {item.linkLabel}
                      <Arrow direction="up-right" className="transition-transform group-hover:-translate-y-0.5" />
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </div>
                  {item.media && (
                    <div className="col-span-2 col-start-1 max-w-[13rem] max-md:col-start-2 max-md:max-w-[11rem] md:col-span-1 md:col-start-3 md:max-w-none">
                      <div className="border border-line bg-paper p-2 shadow-[0_18px_30px_-24px_rgb(20_43_69/0.5)] transition-transform duration-500 group-hover:-translate-y-1">
                        <Media id={item.media} tag="none" sizes="11rem" />
                      </div>
                      <p className="mt-2 text-[0.75rem] text-ink-muted">Notice as printed</p>
                    </div>
                  )}
                </article>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
