# Fact register: homepage

Every factual claim shown on the homepage, where it comes from, and whether it has been checked
independently. Reviewed 7 December 2026.

**Status key**

- **Published**: stated in an official KPS publication (website page, the newspaper notice of 8 Sept 2026, or an institute graphic). Shown on the site.
- **Corroborated**: also listed by an independent source. Third-party listings often copy institute websites, so this is weak support.
- **Unverified**: no official document seen yet. Shown only where KPS itself publishes it, and listed under *Before launch*.
- **Removed**: not shown, because it is unverifiable, contradictory or belongs to another institution.

KPS sources used:

- `notice`: newspaper notice, kpsinstitute.org/assets/news_paper_08-09-2026.jpeg
- `about`: kpsinstitute.org/about.html
- `admission`: kpsinstitute.org/admission.html
- `contact`: kpsinstitute.org/contact.html
- `mba` / `bba` / `bca`: the department academic pages
- `placement`: kpsinstitute.org/placement.html
- `life`: kpsinstitute.org/student_life_at_kps.html
- `features`: kpsinstitute.org/assets/img/institute_feature.png
- `banner`: kpsinstitute.org/assets/img/carousel/kps4.png
- `president`: kpsinstitute.org/presidents_message.html
- `director`: kpsinstitute.org/directors-message.html
- `secretary`: kpsinstitute.org/secretarys_message.html

## Identity and approvals

| Claim on homepage | Source | Status | Notes |
|---|---|---|---|
| Name: KPS Institute of Management & Technology, Pune | all pages, notice | Published | |
| Trust: The Archangel Education Foundation | notice | Published, **hidden until verified** | The About page spells it "Archangle". **Confirm spelling.** Flag: `institute.verified.trust`. |
| Established 2026 | notice | Published | |
| DTE Code 16367 | notice | **Unverified, hidden** | Not found in any independent listing. Confirm against the DTE Maharashtra / CAP institute list. Flag: `institute.verified.dteCode`. |
| Approved by AICTE, New Delhi | notice, site header | Published, corroborated, **hidden until verified** (flag: `institute.verified.aicte`) | Careers360 lists AICTE (likely copied). **Obtain the AICTE EoA letter (2026–27) and its reference number.** |
| Recognised by DTE, Maharashtra | banner, site header | Published, **hidden until verified** (flag: `institute.verified.dte`) | Notice says "Govt. of Maharashtra". Confirm wording. |
| Affiliated to Savitribai Phule Pune University | notice, site header | Published, corroborated, **hidden until verified** (flag: `institute.verified.sppu`) | Careers360 lists SPPU affiliation. **Obtain the SPPU affiliation letter reference.** |
| Address: Sr. No. 7/2/2, Kunjir Vasti, Manjari Bk, Pune 412307 | contact, notice | Published, corroborated | |

**How hiding works.** Every regulatory and trust claim is read through `src/lib/claims.ts`, which returns nothing until its flag in `institute.verified` is set. The intake figure follows the same rule (flag `institute.verified.intake`). That covers the header strip, hero eyebrow and credentials band, the programme rows' Intake fact, the Programmes intro, the Academics menu, the Admissions DTE row, the Leadership trust line, the footer statutory and copyright lines, the meta description and the structured data. Set a flag to true only when the document is on hand, and note the document's reference here.

## Programmes

| Claim | Source | Status | Notes |
|---|---|---|---|
| MBA, MCA, BBA, BCA offered | about, admission, notice | Published | |
| Intake 120 per programme | about, admission | Published, **hidden until verified** | "approved intake capacity of 120". Confirm against the AICTE EoA. Flag: `institute.verified.intake`. |
| MBA and MCA: 2 years, 4 semesters | home page cards | Published | |
| BBA and BCA: 4 years, 8 semesters | home page cards | Published | Consistent with the SPPU NEP four-year UG structure. Confirm. |
| MBA specialisations (6): MKT, FIN, HRM, OSCM, Business Analytics, Agri-Business | mba | Published | |
| BBA specialisations (5): MKT, FIN, HRM, Agri-Business, Services Management | bba | Published | |
| MCA and BCA specialisations | none | n/a | None listed, so none shown. |

## Leadership

| Claim | Source | Status | Notes |
|---|---|---|---|
| President: Mr. Malhari Popat Kunjir | notice; president (signed "Mr. Malhari Kunjir") | Published | |
| Secretary: Mrs. Snehal Malhari Kunjir | notice | Published | |
| Director: Dr. Siddharth Prabhakar Sorate | notice | Published | |
| President's message (quoted verbatim) | president | Published | Signed by name on the official site, with portrait. This is the leadership quotation used on the homepage. **Ask KPS to confirm it is approved for the new site.** |
| President's portrait | president (`about/md.jpeg`) | Published | Cropped to remove Kunjir Public School signage in the background. |
| Director's message | director | **Removed from homepage** | The same text appears word for word as the *Secretary's* message, and neither is signed by name. It cannot be attributed with confidence. **Obtain an approved, signed Director's message.** |

## Facilities

| Claim | Source | Status | Notes |
|---|---|---|---|
| The eight facilities listed (classrooms, computer labs, library, Wi-Fi and smart classrooms, conference and seminar hall, canteen/sports/recreation, transport, CCTV) | features | **Unverified** | KPS publishes them in a promotional graphic. Shown as "as listed by the Institute". Confirm each exists today. |
| Building images | carousel and kps_build renders | n/a | Architectural Visualisations, always labelled. |

## Student life

| Claim | Source | Status | Notes |
|---|---|---|---|
| Clubs (Management, Entrepreneurship, Coding, Cultural, Sports, Innovation, Social Responsibility) | life | **Unverified, hidden** | Published by KPS, but the institute was established in 2026, so these may be planned. **Not shown** until confirmed: set `life.confirmed` in `src/content/home.ts`. The section instead points visitors to the admissions office. |
| NSS activities, annual festival, sports meet, Traditional Day | life | **Removed** | An NSS unit needs university allotment, and events cannot have happened yet. Not shown until confirmed. |

| "Why KPS" and Learning points | about (Vision, Mission, Core Values), placement | Published | Rewritten to use only the published mission, core values and Training & Placement Cell objectives. |

## Placements

| Claim | Source | Status | Notes |
|---|---|---|---|
| Training & Placement Cell, objectives and training activities | placement | Published | Shown as the Cell's programme, not as outcomes. |
| Placement officer phone and email | placement | Published | |
| Recruiter names and logos | placement, carousel/kps3.png | **Removed** | The graphic is titled "Top recruiters in Pune for MBA & MCA graduates", so it describes general Pune employers, not KPS recruiters. |
| Placement statistics | none | n/a | None exist, so none shown. |

## Contact

| Claim | Source | Status | Notes |
|---|---|---|---|
| +91 95799 24374, +91 95799 27147 (admissions) | contact, notice | Published | |
| +91 95799 28842 (placement) | placement, contact | Published | |
| enquiry@ / info@ / placement@kpsinstitute.org | contact, placement | Published | The domain has a working MX record (mail.kpsinstitute.org). Inbox delivery not tested. |
| WhatsApp +91 95799 24374 | site WhatsApp link | Published | |

## Admissions and notices

| Claim | Source | Status | Notes |
|---|---|---|---|
| "Admissions open 2026–27" | site home banner | **Removed** | The last dated schedule (notice) closed 15 Sept 2026. Re-enable with `institute.admissions.open` once confirmed. |
| CAP-vacancy schedule, 8 Sept 2026 | notice | Published | Shown as **Archived**. |
| Merit lists | merit-list pages | **Removed** | The four merit-list pages exist but contain no lists. |

## Things on the current site that belong to another institution

- **Gallery** (`assets/img/gallery_1/*`): photographs of *Kunjir Public School & Junior College* (their alt text says so). Not used.
- **Mandatory Disclosure page**: the CBSE disclosure of *Kunjir Public School & Junior College* (affiliation 1131030). Not linked from the KPS site. **KPS needs its own AICTE mandatory disclosure before launch.**
- `kps_img.png`, `kps_stud.png`, `about/college2.png`, `student.png`, `stud.png`, and the activity composites (`nss.png`, `seminars.png`, `sport.png`, `cultural_events.png`, `placement1.png`): images of people that appear AI-generated. Not used.

## Before launch: documents needed from KPS

1. AICTE Extension of Approval letter 2026–27 (reference number, approved intake per programme).
2. SPPU affiliation letter reference.
3. DTE Maharashtra confirmation of institute code 16367.
4. Trust name spelling (Archangel / Archangle).
5. Signed, approved Director's message, plus written approval to reuse the President's message.
6. Confirmation of each listed facility, and of which clubs and activities are active.
7. AICTE mandatory disclosure for KPS itself.
8. Current admissions status for the next intake.
