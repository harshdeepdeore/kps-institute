# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Two primary audiences, given equal weight:

- **Prospective students** choosing a college for MBA or MCA (graduates) or for BBA or BCA (after Class 12), mostly from Pune and the rest of Maharashtra. They compare programmes, approvals, location and career prospects across several institutes, often on a phone.
- **Their parents or guardians**, who often decide on or pay for admission. They look for proof of legitimacy (approvals, affiliation, DTE code, who runs the institute) before they will call.

Both groups want to reach a real person at the admissions office quickly: by phone, by WhatsApp, or through the enquiry form.

## Product Purpose

The public website of KPS Institute of Management & Technology, Pune. It exists to:

1. Turn interest into admission enquiries, phone calls and WhatsApp messages to the admissions office. This is the main measure of success.
2. Establish trust and legitimacy. Parents, students and regulators must be able to check the approvals, the affiliation, the DTE code and, once published, the AICTE mandatory disclosures. Each one is shown only as the institute publishes it, until documents confirm it (see Verification status).

## Positioning

The position as KPS publishes it. Every claim here that still lacks documentary confirmation is listed under Verification status and must not be stated more strongly than KPS states it.

- A new institute, established in 2026, in Manjari Bk, Haveli, East Pune.
- KPS states that it is approved by AICTE and recognised by DTE Maharashtra. Pending documentary verification.
- KPS states that it is affiliated to Savitribai Phule Pune University. Pending documentary verification.
- Run by the Kunjir family's educational trust. KPS publishes the name as "The Archangel Education Foundation"; the legal spelling is undecided until confirmed.
- MBA, MCA, BBA and BCA are offered together on one campus.

A long track record, alumni outcomes or rankings are not part of the position. They do not exist yet, and nothing may imply that they do.

## Operating Context

- Visitors usually come from search, admissions season (CAP rounds, DTE schedules) or newspaper notices. They compare the site with other Pune colleges' sites.
- Admissions follow the DTE Maharashtra and SPPU calendars. Notices are published as dated documents, and a notice older than the current admission cycle must be shown as archived, never as current.
- The admissions office answers phone calls and WhatsApp messages directly, and enquiries are routed to it.

## Capabilities and Constraints

- Programmes, as published by KPS: MBA and MCA run 2 years (4 semesters); BBA and BCA run 4 years (8 semesters). MBA has six specialisations and BBA has five (see `src/content/programmes.ts`). KPS publishes an intake of 120 per programme; it is hidden on the site until confirmed against the AICTE approval letter.
- The site is built with Next.js (App Router) and Tailwind CSS. All content lives in `src/content/`.
- Images are kept locally in `public/images` and registered in `src/content/media.json`, with the manifest at `docs/asset-manifest.md`.
- The enquiry form posts to `/api/enquiry` and forwards to `ENQUIRY_WEBHOOK_URL`. This must be configured before launch.
- Only the homepage exists. Inner pages are planned (about, academics, admissions, facilities, placements, news, contact) but have not been started.
- **Future:** Marathi or bilingual content is expected later, so layouts and copy structures must allow for longer translated text and a language switch.
## Verification status

These are institutional claims. None of them may be presented as a confirmed fact until the document named below is on hand. The AICTE, DTE (including the code) and SPPU claims, the intake figure and the trust's legal name are hidden on the site until then: each has a flag in `institute.verified` (`src/content/institute.ts`), every component reads them through `src/lib/claims.ts`, and a flag is set to true only on documentary evidence. Once verified, a claim is shown exactly as worded in the document, never strengthened or extended. Full sourcing is in `docs/fact-register.md`.

| Claim | Current status | Needed to confirm |
|---|---|---|
| AICTE approval | Pending documentary verification; published by KPS; hidden on the site | The AICTE Extension of Approval (EoA) letter for 2026–27 |
| DTE Maharashtra recognition, DTE code 16367 | Pending documentary verification; published by KPS, not found in any independent listing; hidden on the site | The DTE institute listing or recognition letter |
| SPPU affiliation | Pending documentary verification; published by KPS; hidden on the site | The SPPU affiliation letter |
| Trust's legal name | Undecided; published as "The Archangel Education Foundation"; hidden on the site (the copyright line uses the institute's name) | The trust registration certificate |
| Intake of 120 per programme | Pending documentary verification; published by KPS; hidden on the site (flag `institute.verified.intake`) | The approved intake in the AICTE EoA letter |
| Durations and specialisations | Published by KPS and consistent across its pages; matched against the fact register on 8 December 2026; shown as published | The SPPU affiliation letter or syllabus | The AICTE EoA and the SPPU affiliation letter |
| Facilities list | Published by KPS as a graphic; not inspected | Confirmation from KPS, or photographs |
| Clubs, NSS, festivals, sports | Listed by KPS only in generic terms; hidden on the site | Confirmation from KPS of what actually runs |
| Director's message | Unsigned on kpsinstitute.org; not used | A signed, approved text |
| Admissions status for the current cycle | The last published schedule closed on 15 September 2026 | A current admissions notice |

## Brand Commitments

- Name: KPS Institute of Management & Technology, Pune ("KPS").
- Crest logo: `public/images/logo/`, sourced from kpsinstitute.org.
- Motto: Knowledge · Power · Strength.
- Voice: factual, measured and institutional. Claims are stated plainly and only when they have a source.

## Evidence on Hand

- Official KPS sources: kpsinstitute.org pages (about, admission, contact, the department pages, placement, student life, and the President's, Director's and Secretary's messages), plus the newspaper notice of 8 September 2026. All are catalogued in `docs/fact-register.md`.
- Architectural visualisations of the campus building from kpsinstitute.org. They must always be labelled "Architectural Visualisation".
- The President's portrait and signed message, the source of the verbatim extracts on the homepage.
- Licensed Unsplash and Pexels photographs. They must always be labelled "Representative Image" and never presented as KPS students, staff or facilities. Credits are in `docs/asset-manifest.md`.
- **Absent, and must not be invented:**
  - placement statistics, recruiters, alumni and testimonials;
  - rankings and awards;
  - real campus or student photographs;
  - confirmed clubs, festivals, NSS activity and sports;
  - a signed Director's message.

  Gallery photos on kpsinstitute.org show Kunjir Public School, a different institution, and must not be used.

## Product Principles

1. **Verified or absent.** Every factual claim traces to an official source in the fact register. A claim that cannot be traced is removed or hidden, not softened.
2. **Honest imagery.** Stock photos and renders are always labelled. Nothing implies a campus, students or outcomes that do not exist yet.
3. **Trust before persuasion.** Parents must find approvals, affiliation, management and contact details without hunting for them.
4. **A short path to a person.** Phone, WhatsApp and the enquiry form are never more than one step away, on every page and at every screen size.
5. **Built to grow.** Inner pages, Marathi content and newly confirmed facts slot in through central content and route maps, without redesign.

## Accessibility & Inclusion

- The brief requires an accessible, responsive site, with many visitors on mobile.
- Target WCAG 2.2 AA. This standard is inferred from that requirement and has not been confirmed as a contractual standard.
- Marathi-language support is expected later.
