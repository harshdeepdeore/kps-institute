# KPS Institute of Management & Technology — Website

Phase 1: homepage. Built with Next.js 16 (App Router), React 19 and Tailwind CSS 4.
Requirements, the photo shoot list and the facts still to confirm are in
[docs/phase-1-requirements.md](docs/phase-1-requirements.md).

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # runs the asset check, then the production build
npm run lint
```

## Structure

```
src/
  app/
    layout.tsx          fonts, metadata, header/footer, JSON-LD, skip link
    page.tsx            homepage: the order of sections
    globals.css         design tokens (@theme), layout utilities, base styles
    robots.ts, sitemap.ts
  content/              ← everything an editor changes
    institute.ts        name, approvals, address, phones, emails, admissions status, social links
    programmes.ts       MBA / MCA / BBA / BCA
    home.ts             homepage copy, section by section
    news.ts             news & notices (newest first, real items only)
    navigation.ts       header, footer and legal links; `routes` maps every link target
    media.json          photograph registry (see below)
    media.ts            typed access to the registry
  components/
    layout/             SiteHeader, MainNav (client), SiteFooter
    home/               one file per homepage section, + EnquiryForm (client)
    ui/                 Media, BrandMark, SectionLabel, ButtonLink, TextLink, Arrow, Star, RevealObserver
  lib/site.ts           site URL, description, schema.org data
assets-source/          original artwork, not served (e.g. the source logo PNG)
public/images/          logo/ hero/ campus/ students/ classrooms/ faculty/ infrastructure/ events/ placements/
scripts/check-assets.mjs
```

Only three components run in the browser: the navigation, the enquiry form and the
scroll-reveal observer. Everything else is rendered to static HTML.

## Verified claims

The AICTE approval, DTE recognition and code, SPPU affiliation, the approved intake and the trust's legal name are hidden until KPS supplies the documents. Each has a flag in `institute.verified` (`src/content/institute.ts`). When the document is on hand, set its flag to `true` and record the reference in `docs/fact-register.md`; the header, hero, footer, metadata and structured data all update together. Components read these claims only through `src/lib/claims.ts`.

## Navigation

Only the homepage exists, so every header and footer link points to a section anchor on it
(`#programmes`, `#careers`, `#contact` …), defined once in `routes` in
`src/content/navigation.ts`. When an inner page is built, change its entry there (for example
`about: "/about"`) and every link follows. Each programme row has an `#mba`-style anchor; its
"Enquire about MBA" link goes to `#enquire-mba`, which preselects the programme in the enquiry form.

## Replacing a photograph

Every image slot on the site is listed in `src/content/media.json`.

1. Put the file in the matching folder, e.g. `public/images/hero/main-building.jpg`
   (at least 2400 px on the long edge, JPG).
2. Update the entry:

   ```json
   "hero.main": {
     "subject": "Main building exterior with students arriving",
     "folder": "hero",
     "ratio": "4/5",
     "src": "/images/hero/main-building.jpg",
     "width": 3000,
     "height": 3750,
     "alt": "Students walking into the KPS Institute building, Manjari",
     "focus": "50% 40%",
     "status": "kps"
   }
   ```

Next.js serves the image resized, as AVIF/WebP, and lazy-loaded below the fold.
Until a file is supplied, the slot shows a labelled "Photograph to come" placeholder.

The `status` values are:

| Status | Meaning |
|---|---|
| `kps` | A genuine KPS photograph |
| `visualisation` | An architectural render; always captioned "Architectural visualisation" |
| `stock` | A licensed stock photograph (Unsplash or Pexels), always tagged "Representative image". It must record `creator`, `source` and `license`, or the build fails. |
| `pending` | No image yet |

## Images and credits

- Originals live in `assets-source/` (not served). `python -I scripts/source/build-images.py` resizes them into `public/images/` and regenerates `src/content/media.json`.
- `npm run build` checks the registry and rewrites [docs/asset-manifest.md](docs/asset-manifest.md), which lists every image with its creator, licence and source.
- The footer lists all stock credits under "Photography".

## Configuration

| Variable | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical URL. Defaults to `https://kpsinstitute.org`. |
| `ENQUIRY_WEBHOOK_URL` | Server-side only. `/api/enquiry` validates each enquiry and forwards it to this URL as a JSON POST (`candidate, parent, mobile, city, programme, year, source, receivedAt`), e.g. a CRM, Google Apps Script, Zapier or Make hook. Without it, development logs the enquiry to the console and accepts it; production returns 503 and the form shows the admissions phone and email. |

## Content rules

Search the code for `VERIFY` to find facts that still need confirming. Do not add any of the
following unless KPS has documented them: placement statistics, recruiter names or logos,
rankings, accreditations beyond AICTE, DTE and SPPU, awards, testimonials or facilities.
