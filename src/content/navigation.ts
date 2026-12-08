import { programmes } from "./programmes";

/**
 * Every link on the site resolves through this map.
 * Phase 1 (homepage only): links point to sections of the homepage.
 * Phase 2: change each value to its page route (e.g. about: "/about"); no component changes needed.
 *
 * Deliberately absent until they exist for KPS itself:
 *   Mandatory Disclosure: the current kpsinstitute.org page is Kunjir Public School's CBSE disclosure.
 *   Merit lists: the current pages contain no lists.
 *   Gallery: the current gallery shows Kunjir Public School.
 */
export const routes = {
  home: "/",
  about: "#about",
  vision: "#vision",
  leadership: "#leadership",
  programmes: "#programmes",
  whyKps: "#why-kps",
  learning: "#learning",
  facilities: "#facilities",
  careers: "#careers",
  campusLife: "#campus-life",
  news: "#news",
  enquire: "#enquire",
  contact: "#contact",
  // Interim: the existing KPS privacy policy until the new site has its own page.
  privacy: "https://kpsinstitute.org/privacy-policy.html",
} as const;

export const programmeAnchor = (code: string) => `#${code.toLowerCase()}`;
/** Jumps to the enquiry form with this programme preselected (see EnquiryForm). */
export const enquireFor = (code: string) => `#enquire-${code.toLowerCase()}`;

export interface NavLink {
  label: string;
  href: string;
  description?: string;
  external?: boolean;
}

export interface NavGroup {
  label: string;
  href: string;
  /** Rendered as a programme panel (postgraduate / undergraduate) instead of a simple list. */
  kind?: "programmes";
  links: NavLink[];
}

export const primaryNav: NavGroup[] = [
  {
    label: "About",
    href: routes.about,
    links: [
      { label: "The Institute", href: routes.about },
      { label: "Vision", href: routes.vision },
      { label: "Leadership & Management", href: routes.leadership },
      { label: "Why KPS", href: routes.whyKps },
    ],
  },
  {
    label: "Academics",
    href: routes.programmes,
    kind: "programmes",
    links: programmes.map((p) => ({ label: p.code, href: programmeAnchor(p.code), description: p.title })),
  },
  {
    label: "Admissions",
    href: routes.enquire,
    links: [
      { label: "Admission enquiry", href: routes.enquire },
      { label: "Notices", href: routes.news },
    ],
  },
  {
    label: "Campus",
    href: routes.facilities,
    links: [
      { label: "Facilities & Infrastructure", href: routes.facilities },
      { label: "Learning experience", href: routes.learning },
      { label: "Student life", href: routes.campusLife },
    ],
  },
  { label: "Placements", href: routes.careers, links: [] },
  { label: "News & Notices", href: routes.news, links: [] },
];

export const utilityNav: NavLink[] = [{ label: "Contact", href: routes.contact }];

export const footerNav: { heading: string; links: NavLink[] }[] = [
  {
    heading: "Programmes",
    links: programmes.map((p) => ({ label: p.title, href: programmeAnchor(p.code) })),
  },
  {
    heading: "Institute",
    links: [
      { label: "About KPS", href: routes.about },
      { label: "Leadership & Management", href: routes.leadership },
      { label: "Facilities & Infrastructure", href: routes.facilities },
      { label: "Student life", href: routes.campusLife },
      { label: "Training & Placement", href: routes.careers },
    ],
  },
  {
    heading: "Admissions",
    links: [
      { label: "Admission enquiry", href: routes.enquire },
      { label: "News & notices", href: routes.news },
      { label: "Contact", href: routes.contact },
    ],
  },
];

export const legalNav: NavLink[] = [{ label: "Privacy Policy", href: routes.privacy, external: true }];
