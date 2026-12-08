---
name: KPS Institute of Management & Technology, Pune
description: A modern Indian institutional prospectus, built for the web.
colors:
  navy: "#142b45"
  navy-deep: "#0d1d30"
  navy-soft: "#23415f"
  paper: "#faf9f6"
  ivory: "#f3efe7"
  mist: "#f0f1f2"
  ink: "#252a30"
  ink-muted: "#565d66"
  line: "#ddd7cc"
  line-dark: "#2e4560"
  gold: "#b89a62"
  gold-ink: "#7d6538"
  on-navy-muted: "#b7c2cf"
  error: "#9b2c2c"
typography:
  display:
    fontFamily: "Newsreader, Iowan Old Style, Georgia, serif"
    fontSize: "clamp(2.6rem, 1.35rem + 3.9vw, 4.75rem)"
    fontWeight: 400
    lineHeight: 1.02
    letterSpacing: "-0.022em"
  register:
    fontFamily: "Newsreader, Iowan Old Style, Georgia, serif"
    fontSize: "clamp(3.25rem, 2rem + 5.5vw, 7rem)"
    fontWeight: 400
    lineHeight: 0.9
    letterSpacing: "-0.03em"
  headline:
    fontFamily: "Newsreader, Iowan Old Style, Georgia, serif"
    fontSize: "clamp(2.05rem, 1.45rem + 2.65vw, 3.75rem)"
    fontWeight: 400
    lineHeight: 1.06
    letterSpacing: "-0.018em"
  statement:
    fontFamily: "Newsreader, Iowan Old Style, Georgia, serif"
    fontSize: "clamp(1.6rem, 1.12rem + 2.1vw, 2.85rem)"
    fontWeight: 400
    lineHeight: 1.22
    letterSpacing: "-0.012em"
  title:
    fontFamily: "Newsreader, Iowan Old Style, Georgia, serif"
    fontSize: "clamp(1.45rem, 1.2rem + 1.05vw, 2.1rem)"
    fontWeight: 400
    lineHeight: 1.15
  lead:
    fontFamily: "IBM Plex Sans, ui-sans-serif, system-ui, Segoe UI, sans-serif"
    fontSize: "clamp(1.1rem, 1.02rem + 0.38vw, 1.3rem)"
    fontWeight: 400
    lineHeight: 1.55
  body:
    fontFamily: "IBM Plex Sans, ui-sans-serif, system-ui, Segoe UI, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.65
  body-large:
    fontFamily: "IBM Plex Sans, ui-sans-serif, system-ui, Segoe UI, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.65
  label:
    fontFamily: "IBM Plex Sans, ui-sans-serif, system-ui, Segoe UI, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 500
    lineHeight: 1.4
    letterSpacing: "0.14em"
rounded:
  none: "0px"
  subtle: "2px"
spacing:
  shell-max: "90rem"
  shell-gutter: "clamp(1.25rem, 4.2vw, 4rem)"
  column-gap: "clamp(1rem, 2vw, 1.75rem)"
  section-y: "clamp(4.5rem, 3rem + 6vw, 9rem)"
  measure: "34em"
  scroll-offset: "6rem"
components:
  button-primary:
    backgroundColor: "{colors.navy}"
    textColor: "{colors.paper}"
    rounded: "{rounded.none}"
    padding: "12px 20px"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.navy-deep}"
    textColor: "{colors.paper}"
  button-outline:
    backgroundColor: "transparent"
    textColor: "{colors.navy}"
    rounded: "{rounded.none}"
    padding: "12px 20px"
    height: "48px"
  button-outline-hover:
    backgroundColor: "{colors.navy}"
    textColor: "{colors.paper}"
  button-solid-light:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.navy}"
    rounded: "{rounded.none}"
    padding: "12px 20px"
    height: "48px"
  button-solid-light-hover:
    backgroundColor: "{colors.ivory}"
    textColor: "{colors.navy}"
  text-link:
    textColor: "{colors.navy}"
    typography: "{typography.body}"
  input-field:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "10px 0"
  disclosure-tag:
    backgroundColor: "{colors.navy-deep}"
    textColor: "{colors.paper}"
    rounded: "{rounded.none}"
    padding: "4px 8px"
---

# Design System: KPS Institute of Management & Technology, Pune

## Overview

**Creative North Star: "The Pune Prospectus"**

The KPS site reads like a printed college prospectus, custom-made for a new Pune institute and translated into the web: warm paper, navy ink, a serif that carries authority without stiffness, and gold used the way a crest uses it, sparingly and with meaning. Content is laid out the way a good prospectus lays it out: numbered sections, ruled registers, facts set in tidy columns, large and carefully cropped photographs, generous margins. It should feel like a modern Indian institution that knows exactly what it offers and states it plainly.

The system earns trust through restraint and structure, not decoration. Hairline rules do the work that shadows and cards do elsewhere. Asymmetric twelve-column compositions change from section to section, so the page has rhythm rather than repetition: a sticky index beside a mosaic, a full-bleed photograph with an inset title, a register of programmes, a navy ledger beside a form. Ivory and navy grounds alternate selectively to pace the scroll.

It must not look like a government portal, a generic corporate template, a SaaS landing page or an AI-generated website. Every page and section should feel designed for KPS specifically: consistent in voice, never identical in composition.

This document defines a vocabulary, not a template. Tokens, type, rules and the signature components are shared across the whole site; page layouts are not. Each inner page composes that vocabulary into its own editorial arrangement, chosen for its content, the way each spread of a well-made prospectus is laid out for what it has to say.

**Key Characteristics:**

- Newsreader serif headlines over IBM Plex Sans text, set at a generous fluid scale.
- Deep navy, warm paper and ivory, with a restrained muted gold.
- Hairline rules, ruled lists and numbered section labels instead of cards and shadows.
- Asymmetric editorial compositions on a 4 / 8 / 12-column grid, with a different layout for each section.
- Large photography with deliberate crops, bleeds and insets, always honestly labelled.
- Quiet motion: a single fade-and-rise reveal, nudging arrows, drawn underlines.
- Institutional claims appear only once verified. The design holds its shape whether or not they are present.

## Colors

An institutional palette of ink and paper: navy carries authority, warm off-white grounds carry warmth, and gold appears only as a seal.

### Primary

- **Prospectus Navy** (navy): the institution's voice. Used for headlines, primary buttons, the header Enquire button, navy feature sections (Careers, the Admissions panel) and text selection.
- **Night Navy** (navy-deep): the hover state of primary buttons, the footer ground, and the backing of image disclosure tags.
- **Slate Navy** (navy-soft): secondary emphasis within navy text, such as the italic accent in the hero headline, and a faint tint behind images while they load.

### Secondary

- **Crest Gold** (gold): the crest's four-point star, section-label numerals on navy, the active-nav underline, focus rings on navy, and the eyebrow and link accents on dark grounds. It is decorative on light grounds (2.5:1 on paper) and must never be used there as text.
- **Ledger Gold** (gold-ink): the gold that reads on light grounds. Section-label numerals, "Specialisations" and other small labels, focus rings on light grounds, and hover tints on programme codes (5.3:1 on paper, 4.8:1 on ivory).

### Neutral

- **Prospectus Paper** (paper): the default page ground and the text colour on navy.
- **Warm Ivory** (ivory): an alternate ground used selectively (Programmes, Leadership) to pace the scroll and separate long sections.
- **Mist** (mist): a cool, pale alternate ground used once (Facilities) as a counterpoint to ivory.
- **Ink** (ink): body text (13.7:1 on paper).
- **Muted Ink** (ink-muted): secondary text, metadata and labels (6.3:1 on paper, 5.8:1 on ivory).
- **Rule** (line): hairlines, dividers and field underlines on light grounds.
- **Rule on Navy** (line-dark): hairlines and dividers on navy grounds.
- **Mist on Navy** (on-navy-muted): secondary text and labels on navy (8.0:1).
- **Error Red** (error): form validation text and the error border (7.1:1 on paper). Used only for errors.

### Named Rules

**The Seal Rule.** Gold is a seal, not a paint. It appears as small marks (the star, a numeral, an underline, a focus ring) and never fills a button, a panel or a background.

**The Two-Gold Rule.** On light grounds, gold text is always Ledger Gold. Crest Gold is text-safe only on navy.

**The Selective Ivory Rule.** Ivory and mist grounds are pacing devices. Never alternate grounds mechanically section by section; most sections sit on paper.

## Typography

**Display Font:** Newsreader (with Iowan Old Style, Georgia, serif), variable, with the optical-size axis and italics.
**Body Font:** IBM Plex Sans (with ui-sans-serif, system-ui, Segoe UI, sans-serif), in weights 400, 500 and 600.

**Character:** A literary, optically sized serif paired with a precise, slightly technical sans. The serif carries the institution's voice in headlines, programme codes and quotations; the sans carries facts, forms and navigation. Together they read as a prospectus written by a management and technology school.

### Hierarchy

- **Display** (400, fluid 2.6–4.75rem, 1.02): the single hero headline. An italic phrase in Slate Navy may carry the accent.
- **Register** (400, fluid 3.25–7rem, 0.9): programme abbreviations (MBA, MCA, BBA, BCA) set very large as the lead column of a ruled register. Reserved for codes and short identifiers.
- **Headline** (400, fluid 2.05–3.75rem, 1.06): section headings (h2).
- **Statement** (400, fluid 1.6–2.85rem, 1.22): editorial statements and pull quotes, such as the About statement and the mission quotation.
- **Title** (400, fluid 1.45–2.1rem, 1.15): sub-headings (h3), programme titles and the form title.
- **Lead** (400, fluid 1.1–1.3rem, 1.55): introductory paragraphs under a headline.
- **Body** (400, 1.0625rem, rising to 1.125rem from 64rem; 1.65): running text, limited to a measure of 34em.
- **Label** (500, 0.75rem, 0.14em tracking, uppercase): eyebrows, section labels, field labels, captions and metadata terms.

Inline text sizes cluster at 0.95rem (links, buttons, nav), 0.85–0.9rem (captions, helper text) and 1.02rem (menu and form text). Reuse these steps rather than adding new ones.

### Named Rules

**The Regular-Weight Serif Rule.** Headlines are always Newsreader at 400. Hierarchy comes from size, optical sizing and space, never from bold serif.

**The Label Grammar Rule.** Every section opens with a numbered label: a gold numeral, the section name in uppercase Label style, and a hairline running to the edge of its column.

**The Balanced Headline Rule.** Headings use balanced wrapping and paragraphs use pretty wrapping. Hand-placed line breaks are not used in headlines.

## Layout

- **Shell.** Content sits in a single shell with a maximum width of 90rem and a fluid gutter. Every section aligns to it.
- **Grid.** The editorial grid has 4 columns on mobile, 8 from 48rem and 12 from 64rem, with a fluid column gap. Compositions span columns asymmetrically: for example, a 6-column text block beside a 6-column image that bleeds to the viewport edge, a 4-column sticky intro beside an 8-column body, or a 5/6 split between navy and paper.
- **Bleeds.** Images may break out of the shell to the right or left viewport edge (`bleed-right`, `bleed-left`), or to both edges on mobile (`bleed-x`). A bleed is a deliberate compositional move, used about once per section at most.
- **Vertical rhythm.** Sections use a fluid block padding (4.5rem to 9rem). Within a section, the label sits about 2.5rem above the headline, and blocks are separated by 3.5–6rem.
- **Measure.** Running text is limited to 34em.
- **Breakpoints.** xs 30rem, sm 40rem, md 48rem, lg 64rem, xl 80rem. The main layout change is at lg (64rem): desktop navigation, sticky side columns and 12-column compositions.
- **Responsive behaviour.**
  - Multi-column compositions stack in reading order on mobile.
  - Sticky intros become static.
  - Bled images run edge to edge.
  - The hero's inset photograph moves from overlapping the left edge (desktop) to the bottom-right corner.
  - The six-item credentials band reflows from 6 columns to 3, then to 2, with its dividers following the grid at each step.
  - Programme registers stack code, text and image.
  - Nothing scrolls horizontally at 375px.
- **Anchors.** The scroll offset is 6rem, so anchored sections land clear of the sticky header.

### Compositions, not templates

**The Own-Composition Rule.** Every page gets its own editorial composition, designed for its content. Consistency comes from the shared vocabulary (shell and grid, the type scale, Section Labels, hairline rules, ledgers, the Media Frame, buttons and fields), never from repeating a page structure. The homepage arrangement below is a record of one page, not a pattern to copy.

- Reuse primitives freely; reuse a section's composition rarely, and never two sections in a row or on the same page.
- A signature component such as the Register Row or Ledger may recur wherever its content genuinely calls for it (comparable items, facts), but its surrounding composition should still be specific to that page.
- Inner pages may introduce new compositions (a long-form reading column for a message, a timeline for an admissions schedule, a document ledger for notices and disclosures) built from the same tokens and rules. Record a new signature component here only once it has been shipped and reused.
- Each page keeps the numbered Section Label grammar, restarting at 01.

### Phone compositions (below 48rem)

Phones get their own arrangements of the same vocabulary rather than the desktop columns stacked. Desktop (from lg) is unaffected.

- **Chrome.** The navy institutional strip is hidden; the header is 64px (56px condensed) with a 40px crest. The hero opens with the institute's full name as a label.
- **Hero.** Name, eyebrow, a four-line headline (the italic phrase on its own lines), the lead, then a full-width primary button; the campus visualisation follows within the first screen, then a ruled four-cell programme register (code, Master's/Bachelor's), then the six-cell credentials ledger in two columns.
- **Programmes.** A register entry per degree: the large code bottom-aligned beside a square photograph, title and summary, specialisations folded into a `<details>` disclosure, and a full-width "Enquire about …" row.
- **About.** The vision closes the section as a full-width navy panel.
- **Learning.** Modes of learning in a two-column ruled grid; the photograph pair side by side, the second dropped to stagger.
- **Careers.** The Cell's objectives as a run-in serif list on navy instead of ruled rows.
- **Student life.** Portrait and square side by side, bottom-aligned, over a full-width group photograph; images never overlap a disclosure tag.
- **Footer.** Link columns two-up.
- **Touch.** Every control is at least 44px tall on phones and tablets; text links extend their hit area invisibly.

**The Admissions Bar.** On phones only, a fixed bottom bar (Call · WhatsApp · Enquire, 56px, paper with a navy Enquire cell, square) appears once the hero has scrolled away and steps aside while the enquiry section or footer contacts are on screen and while the menu is open. It is the only floating element in the system.

**The Contents-Page Menu.** Below lg, the menu sheet opens with a ruled three-cell quick-contact strip on ivory (Call, WhatsApp, Email), then numbered sections in serif (01–06) with plus/minus disclosure; Academics opens to a ruled two-by-two programme register. The admissions button sits at the foot. The sheet fades in and its rows rise 8px in sequence (none under reduced motion); focus moves into the sheet on open and returns to the Menu button on Escape.

### Homepage section compositions (record)

On the homepage, each section has its own layout and none repeats another's.

| # | Section | Composition |
|---|---|---|
| — | Hero | A text column (eyebrow with star separators, display headline, lead, primary button plus text link, and a programme index of serif codes) beside a full-height architectural visualisation bleeding right, with a paper-framed inset photograph overlapping it. A ruled six-cell credentials band below (see Verified Claims). |
| 01 | About | A large statement headline; an aerial visualisation bleeding left with its caption; body text and the vision offset to the right. |
| 02 | Programmes (ivory) | A register: per level, one ruled row per degree with a huge serif code, the title, summary and specialisations, duration and intake facts, a 4:3 photograph and an enquire arrow. |
| 03 | Why KPS | A sticky intro column beside three pillars numbered i, ii, iii in roman numerals. |
| 04 | Learning experience | A full-bleed 21:9 photograph with an inset title, the mission as a statement quote, ruled modes of learning, and an offset pair of photographs. |
| 05 | Facilities (mist) | A sticky numbered facility index beside an asymmetric mosaic: a tall building visualisation, two 4:3 photographs and one 21:9 photograph. |
| 06 | Careers (navy) | Training & Placement Cell objectives in a two-column ruled list, Cell contacts, and a numbered pathway. |
| 07 | Student life | Confirmed content only, otherwise a prompt to ask the admissions office; a three-image collage at 4:5, 3:2 and 1:1. |
| 08 | Leadership (ivory) | The crest and trust line; office-bearers as a ruled definition list; the President's portrait (4:5) with a blockquote of verbatim message extracts. |
| 09 | News & notices | A dated ledger: a large day numeral, category label, Archived marker, title, summary and a thumbnail of the notice. |
| 10 | Admissions | A navy column with ruled Call, WhatsApp and Email rows (plus the DTE Code once verified), beside the enquiry form on paper. On desktop, a split background runs the navy half to the viewport edge. |

## Elevation & Depth

The system is flat. Depth comes from tonal grounds (paper, ivory, mist, navy), hairline rules, overlapping photographs (the framed hero inset) and bleeds, not from shadows.

### Shadow Vocabulary

- **Panel drop** (`box-shadow: 0 24px 48px -32px rgb(20 43 69 / 0.35)`): used only under the desktop navigation dropdown panel, to separate it from the page beneath. It is the only shadow in the system.

### Named Rules

**The Ruled-Not-Raised Rule.** Group content with hairlines, ruled lists and grounds. Shadows, elevated cards and floating tiles are not part of this system.

## Shapes

The form language is square and ruled.

- **Corners.** Corners are square (0) throughout: buttons, images, inputs, tags, panels. A subtle 2px radius is permitted on future interactive controls where it aids affordance. Pill shapes and large radii are never used.
- **Lines.** Lines are 1px hairlines in Rule or Rule on Navy. Two-pixel lines are reserved for emphasis: the gold active-nav underline, the navy rule above the form's success state, the gold left rule on an intro aside, and the error left rule.
- **Image frames.** Photographs sit in clean rectangles at fixed ratios. An inset photograph is framed by a 6–10px paper border, like a print laid on a page.
- **The star.** The four-point star from the KPS crest is the only ornament. It separates eyebrow items and motto words and marks the mobile-menu phone link, at 0.5–0.6rem in Crest Gold.

## Components

### Buttons

Square, confident and quiet. The arrow does the talking.

- **Shape:** square (0), minimum height 48px (44px in the header), padding 12px 20px. Label in Plex Sans 500 at 0.95rem with slight tracking, and a trailing arrow glyph justified to the far edge.
- **Primary (solid):** navy ground with paper text. Hover deepens to Night Navy, and the arrow slides 4px right over 300ms.
- **Outline:** a hairline navy border at 30% opacity with navy text. Hover fills navy with paper text.
- **Light variants (on navy):** solid paper with navy text, hovering to ivory; or a paper outline that fills on hover.
- **Focus:** a 2px Ledger Gold outline offset 3px (Crest Gold on navy).
- **Text link:** navy text with a hairline underline at 25% opacity that darkens on hover, and a trailing arrow that nudges right. On navy, the underline is gold.

### Inputs / Fields

Underline-only fields, like a printed form.

- **Style:** transparent background, no box, a 1px bottom rule in ink at 30% opacity, 10px vertical padding, text at 1.02rem. Labels sit above in Label style and Muted Ink.
- **Select:** the same underline, with a small navy chevron drawn inline.
- **Focus:** the bottom rule turns navy. The global focus outline also applies to keyboard focus.
- **Error:** the bottom rule turns Error Red, and a message appears below at 0.85rem in Error Red, linked with `aria-describedby`. On submit, focus moves to the first invalid field.
- **Feedback:** send failures sit in a polite live region with a 2px coloured left rule. Success replaces the form with a status block opened by a navy rule.
- **Layout:** two columns from sm and one column on mobile, with a full-width submit button on mobile.

### Navigation

- **Header:** a sticky paper bar, 96px tall on desktop (80px on mobile), that condenses to 64px after scrolling and gains a bottom hairline. Above it, a navy utility strip carries the Established year and the campus location, plus utility links from lg. The DTE code and affiliation take their places there only once verified (see Verified Claims).
- **Fit:** the brand caption ("Institute of Management & Technology, Pune") shows beside the desktop menu only from 84rem, where both fit, and below lg where the menu collapses; between lg and 84rem the lockup is the crest and "KPS" alone, and menu items tighten from 12px to 8px side padding until xl. Nothing in the header wraps.
- **Desktop menu:** text items in 0.95rem ink, hovering to navy. A group with a panel shows a chevron and draws a 2px gold underline from the left when open. The panels are full-width paper sheets:
  - a serif title and an overview link on the left, behind a vertical hairline;
  - the programmes panel lists each level as a register, with the serif code, title, duration and intake, and a gold arrow;
  - other panels use two-column ruled link lists with arrows that fade in.

  Panels open on hover or click and close on Escape or a click outside.
- **Mobile:** a "Menu" button with two hairlines that cross into an X opens a full-height paper sheet below the header. Groups are large serif rows (1.65rem) that expand like an accordion, marked by a plus that becomes a minus. Utility links sit below, and the sheet ends with a full-width enquiry button and the admissions phone number. Body scroll is locked while the sheet is open, and tapping any link closes it.
- **Enquire button:** always present in the header from sm.

### Footer

On Night Navy:

- a motto band ("Knowledge ★ Power ★ Strength") in large serif;
- an identity column with the crest mark, address, Google Maps link, and ruled admissions, placements and email contacts;
- three link columns with gold Label headings;
- an enquiry prompt;
- a statutory line showing the year established, then the DTE code, approval and affiliation, each only once verified and then exactly as published, plus legal links and the copyright notice (in the trust's name once verified, otherwise the institute's);
- an expandable Photography disclosure listing every stock-photo credit.

### Verified Claims (content rule for components)

Regulatory and trust details (the AICTE approval, DTE recognition and code, SPPU affiliation, the approved intake, and the trust's legal name) are never hard-coded into a component. Every component reads them from one source, `src/lib/claims.ts`, which returns nothing until the matching flag in `institute.verified` is set on documentary evidence (see PRODUCT.md, Verification status).

- **Absent means omitted, not softened.** An unverified claim disappears along with its separator; it is never shown with "pending", a question mark or smaller type.
- **Structures hold their shape.** A component whose rhythm depends on a fixed count fills unverified slots with published, non-regulatory facts instead of collapsing. The credentials band always shows six cells: Established, the verified items (with Intake last), and Campus, Postgraduate, Undergraduate, Academic year and Duration filling any gaps in that order.
- **Text stays grammatical either way.** Sentences that mention a claim append it as a separate clause, so the copy reads correctly with or without it.
- **Metadata follows the page.** The meta description and the search-engine structured data obey the same flags.

### Section Label (signature)

A gold tabular numeral, the section name in uppercase Label style, and a hairline that fills the rest of the line. It opens every homepage section in order (01–10) and gives the page its prospectus pagination.

### Register Row (signature)

A full-width ruled row with a huge serif code in the lead column, the title and facts in the middle, a 4:3 photograph, and a square bordered arrow cell that fills navy on hover. On hover, the code tints to Ledger Gold and the photograph scales by 3% over 700ms. Used for programmes, and suitable for any set of comparable items such as departments or specialisations.

### Media Frame and Disclosure Tag (signature)

Every photograph goes through one media component: an optimised image in a fixed-ratio frame with a focal point.

- **Disclosure tag:** stock photographs carry the tag "Representative Image" and renders carry "Architectural Visualisation". The tag is a small square label (0.6rem uppercase, 0.08em tracking, paper text on Night Navy at 80%, 4px × 8px padding) pinned to a chosen corner. It keeps its natural one-line width and wraps to two lines only when its frame is narrower than the label (keeping a 0.75rem margin), so it is never clipped. Never remove or hide it on stock or rendered images.
- **Ratios in use:** 4:5 (portraits, tall facility images, inset), 4:3 (programmes, facility pairs), 3:2 (aerial, secondary), 21:9 (wide learning and classroom bands), 1:1 (collage accent), and 16:10 or auto for the hero on larger screens.
- **Missing images:** a missing image renders a hatched paper placeholder that names the subject, never a broken frame.

### Ledger and Definition Lists

Facts are set as ruled definition lists: a Label-style term in a fixed column (about 7rem) beside its value, separated by hairlines. Used for contacts, credentials, office-bearers and programme facts. The credentials band is a horizontal variant, with dividers that follow the grid.

### Motion

- **Reveal:** one scroll reveal per block, applied by a single page-level observer. Elements fade in from 14px below over 900ms using the editorial easing (cubic-bezier(0.22, 1, 0.36, 1)), once only.
- **No JavaScript:** content is visible without JavaScript.
- **Reduced motion:** with `prefers-reduced-motion`, reveals and smooth scrolling are off.
- **Micro-interactions:** colour changes take 300ms, the header condensing and border changes take 500ms, and image hover scaling takes 700ms. Arrows move 4px.
- **Not used:** parallax, counters, carousels, autoplay and scroll-jacking.

## Do's and Don'ts

### Do:

- **Do** open every major section with the numbered Section Label, and give each section its own asymmetric composition on the 12-column grid.
- **Do** set headlines in Newsreader 400 and facts, forms and navigation in IBM Plex Sans; keep running text within a 34em measure.
- **Do** separate and group content with hairline rules, ruled lists and definition lists in Rule (or Rule on Navy).
- **Do** use Ledger Gold for gold-toned text on light grounds and keep Crest Gold for marks, and for text on navy only.
- **Do** use ivory and mist grounds selectively to pace a page, and navy grounds for one or two feature sections per page.
- **Do** crop photographs deliberately: fixed ratios, set focal points, an occasional bleed or framed inset. Always keep the "Representative Image" or "Architectural Visualisation" tag on stock and rendered images.
- **Do** keep buttons square (or subtly rounded at 2px at most), with a trailing arrow that nudges 4px on hover.
- **Do** make every form field underline-only, with a visible label, a navy focus rule, an Error Red message linked to the field, and focus moved to the first error.
- **Do** keep a 2px gold focus outline on every interactive element, touch targets of at least 44px, and text contrast at WCAG 2.2 AA or better.
- **Do** keep motion to the single fade-and-rise reveal and small hover transitions, all disabled under reduced motion.
- **Do** allow for longer Marathi strings: no fixed-width text containers, and labels that can wrap.
- **Do** give every inner page its own composition built from the shared vocabulary, and read every regulatory or trust claim through the verified-claims source.

### Don't:

- **Don't** build rounded card-heavy layouts, drop-shadow tiles or generic SaaS-style feature grids.
- **Don't** use gradient backgrounds, glassmorphism, glows or decorative effects. The only ornament is the crest star.
- **Don't** show animated statistics, fabricated numbers, ranking badges or unverified trust-logo strips.
- **Don't** use repetitive three-icon feature rows or generic icon-grid sections.
- **Don't** repeat a section layout from one section to the next, or build pages from predictable template structures. Don't copy the homepage's section arrangement onto inner pages.
- **Don't** hard-code or restyle around an unverified AICTE, DTE, SPPU, intake or trust claim, and don't present one as confirmed.
- **Don't** use pill-shaped buttons, oversized rounded containers or floating elements.
- **Don't** use a generic stock-photo hero without intentional art direction, or present stock photography as KPS students, staff or facilities.
- **Don't** add parallax, excessive animation or distracting scroll interactions.
- **Don't** use bold serif headlines or Crest Gold text on paper or ivory (2.5:1).
- **Don't** make the site resemble a government portal, a generic corporate template, a SaaS landing page or an AI-generated website.
