import type { MediaKey } from "./media";

/**
 * Homepage copy. Facts are drawn from kpsinstitute.org (About, Director's Message, Placement,
 * Student Life, department pages, the "Institute Features & Highlights" graphic and the newspaper
 * notice of 08-09-2026), read 2026-12-07. Editorial lines make no claims beyond those sources.
 */
export const home = {
  hero: {
    // "Affiliated to SPPU" is appended by the Hero once verified (src/lib/claims.ts).
    eyebrow: ["Manjari, Pune", "Est. 2026"],
    headline: { lead: "Management and technology,", accent: "taught for the work ahead." },
    intro:
      "A new institute in Pune for MBA, MCA, BBA and BCA, combining rigorous academics with practical exposure, employability training and value-based education.",
    primaryCta: { label: "Admission enquiry", href: "#enquire" },
    secondaryCta: { label: "Explore programmes", href: "#programmes" },
  },

  about: {
    statement:
      "A contemporary centre of higher learning, committed to academic excellence, professional competence, ethical leadership and social responsibility.",
    body: [
      "Located at Manjari (Bk), Haveli, on the eastern side of Pune, KPS Institute serves learners building careers in management, computer applications and allied domains.",
      "The academic environment is designed to promote conceptual clarity, communication skills, digital readiness, innovation, teamwork and entrepreneurship, preparing students for both careers and higher studies.",
    ],
    link: { label: "About the Institute", href: "/about" },
  },

  programmes: {
    heading: "Four programmes, two levels of study.",
    intro:
      // The intake sentence is appended by the component once verified (src/lib/claims.ts).
      "Postgraduate and undergraduate degrees in management and computer applications.",
  },

  why: {
    heading: "Knowledge, Power, Strength.",
    intro:
      "The three words on the KPS crest describe how the Institute approaches education: what students learn, what they can do with it, and who they become.",
    pillars: [
      {
        word: "Knowledge",
        title: "Academics with purpose",
        points: [
          "A structured curriculum delivered with modern pedagogy and mentoring.",
          "Specialisations across management: six in the MBA, five in the BBA.",
          "Experiential learning through projects, internships, live assignments and field exposure.",
        ],
      },
      {
        word: "Power",
        title: "Skills that carry into work",
        points: [
          "A dedicated Training & Placement Cell focused on employability.",
          "Aptitude, communication, technical and soft-skills training.",
          "Industry readiness training, corporate exposure and career guidance.",
        ],
      },
      {
        word: "Strength",
        title: "Character and community",
        points: [
          "An inclusive, disciplined and student-centric campus culture rooted in ethics and responsibility.",
          "Encouragement for innovation, entrepreneurship, research orientation and community engagement.",
          "Core values of integrity, respect, diversity and inclusion, and social responsibility.",
        ],
      },
    ],
  },

  learning: {
    heading: "Learning that goes beyond the classroom.",
    quote:
      "To promote experiential learning through projects, internships, live assignments, industry interaction and field exposure.",
    quoteSource: "From the Institute’s mission",
    body:
      "Teaching at KPS combines classroom instruction with mentoring, co-curricular exposure and career-focused training, so that what students study connects to how organisations work.",
    // From the Institute's published mission (kpsinstitute.org/about.html).
    modes: [
      { title: "Projects", detail: "Applying classroom concepts to defined problems." },
      { title: "Internships", detail: "Work experience as part of the programme." },
      { title: "Live assignments", detail: "Tasks drawn from real organisational contexts." },
      { title: "Industry interaction", detail: "Exposure to practice through industry and field visits." },
    ],
  },

  facilities: {
    heading: "Built for study, practice and community.",
    intro:
      "The campus at Manjari (Bk) is being developed for all four programmes. The Institute lists the following facilities.",
    // Source: kpsinstitute.org "Institute Features & Highlights" graphic (institute_feature.png).
    list: [
      "Modern, air-conditioned classrooms",
      "Well-equipped computer labs",
      "Library & digital resources",
      "Wi-Fi campus & smart classrooms",
      "Conference hall & seminar hall",
      "Canteen, sports facilities & recreation area",
      "Transport facility",
      "24×7 CCTV security",
    ],
    mosaic: [
      { media: "facility.building" as MediaKey, title: "The Institute building", note: "Manjari (Bk), Haveli, Pune" },
      { media: "facility.computer-labs" as MediaKey, title: "Computer laboratories", note: "For MCA and BCA practical work" },
      { media: "facility.library" as MediaKey, title: "Library & digital resources", note: "Reading and reference" },
      { media: "facility.classrooms" as MediaKey, title: "Classrooms", note: "Air-conditioned, smart-enabled teaching spaces" },
    ],
  },

  careers: {
    heading: "Preparing for work is part of the programme.",
    intro:
      "The Training & Placement Cell works with students to build employability, industry readiness and the confidence to apply for their first roles.",
    objectives: [
      "Employability skills",
      "Industry readiness training",
      "Internship opportunities",
      "Corporate exposure",
      "Career guidance & counselling",
      "Placement assistance",
      "Entrepreneurship development",
    ],
    pathway: [
      { title: "Aptitude training", detail: "Quantitative, logical and verbal reasoning." },
      { title: "Communication skills", detail: "Spoken and written communication for the workplace." },
      { title: "Soft skills & personality development", detail: "Professional conduct, teamwork and presence." },
      { title: "Technical skill development", detail: "Practical skills for management and computing roles." },
      { title: "Group discussions", detail: "Structured practice in reasoning and articulation." },
      { title: "Résumé building", detail: "Workshops on presenting experience and skills." },
      { title: "Mock interviews", detail: "Interview rehearsal with feedback." },
    ],
    note: "Placement records will be published here once the first batches complete their placement season.",
  },

  life: {
    heading: "Campus life, in full.",
    intro:
      "Student life at KPS is being organised around clubs, events and service. Details of active clubs and activities will be published here as they are confirmed for the first academic year.",
    /**
     * Clubs and activities as listed on kpsinstitute.org/student_life_at_kps.html.
     * Not yet confirmed as active (the Institute was established in 2026), so hidden.
     * Set confirmed: true, and edit the lists, once the Institute confirms them.
     */
    confirmed: false as boolean,
    clubs: [
      "Management Club",
      "Entrepreneurship Club",
      "Coding Club",
      "Cultural Club",
      "Sports Club",
      "Innovation Club",
      "Social Responsibility Club",
    ],
    themes: [
      { title: "Academic", detail: "Seminars, workshops and guest lectures" },
      { title: "Cultural", detail: "Cultural events and competitions" },
      { title: "Sports", detail: "Indoor and outdoor sports" },
      { title: "Service", detail: "Community and social-responsibility activities" },
    ],
    link: { label: "Campus life at KPS", href: "#campus-life" },
  },

  leadership: {
    heading: "Leadership & management",
    // President's Message, kpsinstitute.org/presidents_message.html. Verbatim extracts;
    // signed on the site "Mr. Malhari Kunjir". VERIFY: KPS approval to reuse on the new site.
    message: [
      "Our academic approach is designed to integrate theory with practice so that graduates are job-ready, future ready and life-ready.",
      "We aim to cultivate analytical thinking, digital capability, leadership, teamwork and ethical decision-making across all programmes.",
      "We look forward to building a campus where every student can discover potential, pursue excellence and prepare for a successful professional journey.",
    ],
    messageSource: "From the President’s Message",
    messageAuthor: "President" as const,
    note: "Office-bearers as published in the Institute’s notice of 8 September 2026.",
  },

  news: {
    heading: "News & notices",
  },

  admissions: {
    heading: "Admission enquiries.",
    intro:
      "Share a few details and the admissions office will contact you about programmes, eligibility and the admission process.",
  },
} as const;
