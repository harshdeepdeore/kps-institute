import type { MediaKey } from "./media";

/**
 * Programmes. Source: kpsinstitute.org home, admission and department pages (read 2026-12-07).
 * VERIFY: undergraduate duration (4 years / 8 semesters as stated on the site) and eligibility.
 */
export type Level = "Postgraduate" | "Undergraduate";

export interface Programme {
  code: "MBA" | "MCA" | "BBA" | "BCA";
  title: string;
  level: Level;
  duration: string;
  intake: number;
  summary: string;
  specialisations: string[];
  href: string;
  media: MediaKey;
}

export const programmes: Programme[] = [
  {
    code: "MBA",
    title: "Master of Business Administration",
    level: "Postgraduate",
    duration: "2 years · 4 semesters",
    intake: 120,
    summary:
      "A postgraduate management programme with six specialisations, from marketing and finance to business analytics.",
    specialisations: [
      "Marketing Management",
      "Financial Management",
      "Human Resources Management",
      "Operations & Supply Chain Management",
      "Business Analytics",
      "Agri-Business Management",
    ],
    href: "/academics/mba",
    media: "programme.mba",
  },
  {
    code: "MCA",
    title: "Master of Computer Applications",
    level: "Postgraduate",
    duration: "2 years · 4 semesters",
    intake: 120,
    summary:
      "A postgraduate programme in computer applications for graduates preparing for careers in software and information technology.",
    specialisations: [],
    href: "/academics/mca",
    media: "programme.mca",
  },
  {
    code: "BBA",
    title: "Bachelor of Business Administration",
    level: "Undergraduate",
    duration: "4 years · 8 semesters",
    intake: 120,
    summary:
      "A foundation in business management, entrepreneurship, communication and leadership, built through practical exposure and skill-based learning.",
    specialisations: [
      "Marketing Management",
      "Financial Management",
      "Human Resources Management",
      "Agri-Business Management",
      "Services Management",
    ],
    href: "/academics/bba",
    media: "programme.bba",
  },
  {
    code: "BCA",
    title: "Bachelor of Computer Applications",
    level: "Undergraduate",
    duration: "4 years · 8 semesters",
    intake: 120,
    summary:
      "Foundations in computer science, software development, programming, databases, networking and emerging technologies.",
    specialisations: [],
    href: "/academics/bca",
    media: "programme.bca",
  },
];

export const byLevel = (level: Level) => programmes.filter((p) => p.level === level);
