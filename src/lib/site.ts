import { programmeAnchor } from "@/content/navigation";
import { institute } from "@/content/institute";
import { programmes } from "@/content/programmes";
import { claims } from "@/lib/claims";

export const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL ?? "https://kpsinstitute.org").replace(/\/$/, "");

/** Regulatory wording is added only once verified (src/lib/claims.ts). */
export const siteDescription = [
  "KPS Institute of Management & Technology, Manjari Bk, Pune: MBA, MCA, BBA and BCA programmes.",
  claims.approvals && `${claims.approvals}.`,
  claims.affiliation && `${claims.affiliation}.`,
]
  .filter(Boolean)
  .join(" ");

/** schema.org structured data for search engines. */
export function organisationJsonLd() {
  const a = institute.address;
  return {
    "@context": "https://schema.org",
    "@type": "CollegeOrUniversity",
    "@id": `${siteUrl}/#organization`,
    name: institute.name,
    alternateName: institute.shortName,
    url: siteUrl,
    logo: `${siteUrl}${institute.logo.full.src}`,
    description: siteDescription,
    email: institute.contact.email,
    telephone: institute.contact.admissions[0].replace(/\s/g, ""),
    address: {
      "@type": "PostalAddress",
      streetAddress: a.street,
      addressLocality: a.city,
      addressRegion: a.region,
      postalCode: a.postalCode,
      addressCountry: a.country,
    },
    ...(claims.trust ? { parentOrganization: { "@type": "Organization", name: claims.trust } } : {}),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Programmes",
      itemListElement: programmes.map((p) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "EducationalOccupationalProgram",
          name: `${p.title} (${p.code})`,
          timeToComplete: p.duration.startsWith("2") ? "P2Y" : "P4Y",
          educationalCredentialAwarded: p.title,
          url: `${siteUrl}/${programmeAnchor(p.code)}`,
        },
      })),
    },
    ...(institute.social.length ? { sameAs: institute.social.map((s) => s.href) } : {}),
  };
}

/** Serialised for a <script type="application/ld+json">, with "<" escaped so content cannot close the tag. */
const LT_ESCAPE = String.fromCharCode(92) + "u003c";

export const organisationJsonLdScript = () =>
  JSON.stringify(organisationJsonLd()).replace(/</g, LT_ESCAPE);
