# KPS Institute — Phase 1 Requirements: Assets & Content

Everything below is needed from KPS before the homepage can go live with real content.
Until then, each slot uses a clearly labelled placeholder.

---

## A. Photography

**Shoot brief (applies to every photo)**
- Natural daylight. Avoid harsh midday sun and flash.
- Real students, faculty and staff, with signed consent forms.
- No posed thumbs-up shots, no heavy filters and no AI-generated or AI-edited people.
- Deliver the original camera files. Minimum 3000 px on the long edge. JPG or RAW.
- For each subject, shoot both a horizontal frame and a vertical frame.

| # | Folder | Subject | Orientation / use | Priority |
|---|--------|---------|-------------------|----------|
| 1 | `hero/` | Main building exterior, early morning or late afternoon, people walking in | Tall vertical (4:5) **and** wide (16:9) | Critical |
| 2 | `hero/` | Students in conversation at the entrance or in a corridor (candid) | 4:5 | Critical |
| 3 | `campus/` | Wide establishing shot of the campus and its surroundings | 21:9 panoramic | High |
| 4 | `campus/` | Architectural details: facade, signage, staircase, light through windows | 1:1 / 4:5 | Medium |
| 5 | `classrooms/` | Lecture in progress, faculty at the board, students engaged | 3:2 | Critical |
| 6 | `classrooms/` | Small-group discussion or case-study session (MBA) | 3:2 | High |
| 7 | `infrastructure/` | Computer lab in use (MCA/BCA) | 3:2 | Critical |
| 8 | `infrastructure/` | Library: reading area and stacks | 3:2 + 4:5 | High |
| 9 | `infrastructure/` | Seminar hall or auditorium, Wi-Fi zones, cafeteria (**only facilities that exist**) | 3:2 | High |
| 10 | `faculty/` | Formal portraits: Director, President, Secretary | 4:5, plain neutral background, same lighting for all | Critical |
| 11 | `faculty/` | Faculty members teaching or mentoring (candid) | 3:2 | Medium |
| 12 | `students/` | Student clubs, sports, cultural events | Mixed | High |
| 13 | `events/` | Inauguration, guest lectures, orientation (with dates and captions) | 3:2 | Medium |
| 14 | `placements/` | Training and Placement Cell activities: mock interviews, workshops, recruiter visits | 3:2 | Medium |

> **Important:** the building images currently on kpsinstitute.org (`carousel/kps1–4.png`, `carousel/kps/ksp2–5.png`, `about/college.jpg`)
> look like **architectural renderings or AI-generated images**, not photographs. We will not present them as campus
> photography. Please confirm what they are. If they show the planned building, they can only appear with the label
> "Architectural visualisation".

## B. Brand assets

- [ ] Logo as vector (SVG / AI / EPS / PDF). **Interim:** the raster PNG from kpsinstitute.org (`kps_logo.png`, 1078×1116) has been downloaded to `assets-source/logo/`. The crest was cropped from it for the header, footer and favicon (`public/images/logo/`, `src/app/icon.png`, `src/app/apple-icon.png`). Replace these when the vector artwork arrives.
- [ ] Horizontal logo lockup (crest + wordmark) if one exists, plus a single-colour version (navy and white).
- [ ] Confirm the motto "Knowledge – Power – Strength" as official brand copy.
- [ ] Any existing brand guidelines: colours, fonts, crest usage.
- [ ] Favicon / app icon (we can derive this from the vector crest).

## C. Facts to confirm (the homepage depends on these)

> **Update, 7 Dec 2026.** The newspaper notice of 08-09-2026 on kpsinstitute.org settles several of these. It gives: Establishment 2026; DTE Code 16367; "The Archangel Education Foundation"; President Mr. Malhari Popat Kunjir; Secretary Mrs. Snehal Malhari Kunjir; Director Dr. Siddharth Prabhakar Sorate. The site's "Institute Features & Highlights" graphic lists the facilities, and the homepage now shows that list. The recruiter graphic on the site (kps3.png) is titled "Top recruiters in Pune for MBA & MCA graduates", so it describes Pune employers in general, not KPS recruiters, and it stays off the site. Admissions are shown as **not open** until the office confirms (the last dated schedule closed 15-09-2026). Please still confirm the trust spelling ("Archangel" in the notice, "Archangle" on the About page) and supply portrait photographs of the office-bearers.

| Item | What the current site says | Needed |
|------|----------------------------|--------|
| Legal / trust name | "The Archangle Education Foundation's KPS Institute of Management and Technology, Pune" | Confirm the spelling ("Archangle" or "Archangel") |
| Year of establishment | Not stated ("being launched") | Year, and whether this is the first academic year |
| Approvals | "Approved by AICTE, DTE & Affiliated to Savitribai Phule Pune University" | AICTE approval number/letter, DTE institute code, SPPU affiliation reference |
| LSDB & IIT Bombay logos | Shown without explanation | What the relationship is. **Excluded until documented** |
| Programmes | MBA & MCA 2 yrs; BBA & BCA 4 yrs (8 sem); intake 120 each | Confirm durations (NEP 4-year UG?), intake, eligibility, MCA/BBA/BCA specialisations |
| Leadership | No names on the site | Names, titles and portraits of the President, Secretary and Director, plus approved message text |
| Recruiters | 25 company names/logos on the placement page | **Have these companies actually recruited from KPS, or signed MoUs?** If not, they cannot appear. Excluded until confirmed |
| Placement statistics | None | Only if real (not expected for a new institute) |
| Facilities | Not verified | A definitive list of facilities that exist **today** |
| Admissions status | "Admissions Open for 2026-27"; Against-CAP notice (08-09-2026) | Are admissions still open? Next intake dates and process steps |
| Fees | Not published ("final fee approvals" pending) | Publish or omit |
| Contact | 4 phone numbers, 5 emails incl. two Gmail addresses | Which numbers and emails are public-facing. Replace the Gmail addresses with domain email if possible |
| Social media | Footer links point to generic facebook.com / instagram.com / youtube.com | Real account URLs, or remove the links |
| Map | No embed | Google Maps place link or coordinates |
| News & events | Only the Against-CAP notice | Any real news items with dates, images and text |
| Enquiry form | Fields on site; submission target unknown | Where submissions should go (email, CRM or Google Sheet) |
