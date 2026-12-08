/**
 * Institutional facts.
 * Sources (read 2026-12-07):
 *   [site]   kpsinstitute.org pages (About, Contact, Admission, Placement, department pages)
 *   [notice] KPS newspaper notice dated 08-09-2026 (kpsinstitute.org/assets/news_paper_08-09-2026.jpeg)
 *   [banner] KPS admissions banner (kpsinstitute.org/assets/img/carousel/kps4.png)
 * Items marked VERIFY are listed in docs/phase-1-requirements.md, section C.
 */
export const institute = {
  name: "KPS Institute of Management & Technology",
  shortName: "KPS Institute",
  city: "Pune",
  // [notice] spells "Archangel"; the site's About page spells "Archangle". VERIFY with the trust.
  trust: "The Archangel Education Foundation",
  motto: ["Knowledge", "Power", "Strength"] as const,
  // Raster crest cropped from kpsinstitute.org/assets/img/kps_logo.png. VERIFY: replace with vector artwork.
  logo: {
    crest: { src: "/images/logo/kps-crest.png", width: 181, height: 192 },
    full: { src: "/images/logo/kps-logo.png", width: 600, height: 819 },
  },
  // [notice] "Approved by AICTE New Delhi, Govt. of Maharashtra"; [banner] "Recognized by DTE Maharashtra".
  approvals: "Approved by AICTE, New Delhi · Recognised by DTE, Maharashtra",
  approvalsShort: "Approved by AICTE & DTE",
  affiliation: "Affiliated to Savitribai Phule Pune University",
  affiliationShort: "SPPU",
  established: "2026", // [notice] "Establishment: 2026"
  dteCode: "16367", // [notice] "DTE Code: 16367"

  /**
   * Documentary verification. The approval, affiliation, DTE code and trust name above are
   * shown on the site only when their flag is true (see src/lib/claims.ts). Set a flag to true
   * only when the named document is on hand; record it in docs/fact-register.md.
   */
  verified: {
    aicte: false as boolean, // AICTE Extension of Approval letter, 2026–27
    dte: false as boolean, // DTE Maharashtra recognition
    dteCode: false as boolean, // DTE institute listing showing code 16367
    sppu: false as boolean, // SPPU affiliation letter
    trust: false as boolean, // Trust registration certificate (legal spelling of the name)
    intake: false as boolean, // AICTE EoA letter: approved intake per programme (published by KPS as 120)
  },

  vision:
    "To emerge as a leading institute of management and technology that empowers learners through quality education, innovation, research and ethical leadership for national and global impact.",

  // [notice] office-bearers as printed in the notice of 08-09-2026.
  officeBearers: [
    { role: "President", name: "Mr. Malhari Popat Kunjir", anchor: "president" },
    { role: "Secretary", name: "Mrs. Snehal Malhari Kunjir", anchor: "secretary" },
    { role: "Director", name: "Dr. Siddharth Prabhakar Sorate", anchor: "director" },
  ],

  address: {
    street: "Sr. No. 7/2/2, Kunjir Vasti, Manjari Bk",
    locality: "Haveli",
    city: "Pune",
    region: "Maharashtra",
    postalCode: "412307",
    country: "IN",
  },
  mapUrl:
    "https://www.google.com/maps/search/?api=1&query=KPS+Institute+of+Management+and+Technology+Manjari+Bk+Pune+412307",

  contact: {
    admissions: ["+91 95799 24374", "+91 95799 27147"],
    whatsapp: "919579924374",
    email: "enquiry@kpsinstitute.org",
    generalEmail: "info@kpsinstitute.org",
  },

  placementCell: {
    name: "Training & Placement Cell",
    phone: "+91 95799 28842",
    email: "placement@kpsinstitute.org",
  },

  admissions: {
    // The site still says "Admissions Open for 2026-27", but the last dated schedule closed on
    // 15-09-2026. Keep false until the admissions office confirms an open intake.
    open: false,
    session: "2026–27",
  },

  // VERIFY: the current site links only to facebook.com / instagram.com / youtube.com roots.
  // Add real profile URLs here; the footer hides this list while it is empty.
  social: [] as { label: string; href: string }[],
} as const;

export const telHref = (phone: string) => `tel:${phone.replace(/[^0-9+]/g, "")}`;
