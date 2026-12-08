import type { MediaKey } from "./media";

/**
 * News, events and notices. Only genuine, dated items belong here. Newest first.
 * Past notices stay listed with their date and an "Archived" marker; they are never
 * presented as currently open.
 */
export interface NewsItem {
  date: string; // ISO yyyy-mm-dd
  category: "Admissions" | "Notice" | "Event" | "News";
  title: string;
  summary?: string;
  href: string;
  linkLabel: string;
  archived?: boolean;
  media?: MediaKey;
}

export const news: NewsItem[] = [
  {
    date: "2026-09-08",
    category: "Admissions",
    title: "Admissions against CAP vacancies, 2026–27",
    summary:
      "Published schedule for MBA, MCA, BBA and BCA: applications 6–13 September, merit lists 14 September and confirmation of admission 15 September 2026.",
    href: "/images/events/admissions-notice-2026-09-08.jpg",
    linkLabel: "View the published notice",
    archived: true,
    media: "news.notice",
  },
];

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** Deterministic formatting (no locale or timezone drift between server and browser). */
export const formatDate = (iso: string) => {
  const [y, m, d] = iso.split("-").map(Number);
  return { day: String(d).padStart(2, "0"), month: MONTHS[m - 1], year: String(y) };
};
