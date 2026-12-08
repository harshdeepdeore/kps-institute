import { institute } from "@/content/institute";

/**
 * Institutional claims that depend on documentary verification.
 *
 * Every regulatory or trust claim on the site is read from here, never from `institute`
 * directly. Each value is null until its flag in `institute.verified` is set to true,
 * and components omit anything that is null. Flip a flag only when the document named
 * in docs/fact-register.md ("Verification status") is on hand.
 */
const v = institute.verified;

const approvalParts = [
  v.aicte ? "Approved by AICTE, New Delhi" : null,
  v.dte ? "Recognised by DTE, Maharashtra" : null,
].filter((s): s is string => s !== null);

export const claims = {
  /** "Approved by AICTE, New Delhi · Recognised by DTE, Maharashtra", or the verified part. */
  approvals: approvalParts.length ? approvalParts.join(" · ") : null,
  aicte: v.aicte ? "AICTE, New Delhi" : null,
  dte: v.dte ? "DTE, Maharashtra" : null,
  dteCode: v.dteCode ? institute.dteCode : null,
  /** "Affiliated to Savitribai Phule Pune University" */
  affiliation: v.sppu ? institute.affiliation : null,
  affiliationShort: v.sppu ? `Affiliated to ${institute.affiliationShort}` : null,
  /** Legal name of the managing trust. */
  trust: v.trust ? institute.trust : null,
  /** Approved intake per programme; read the figure from the programme only when this is true. */
  intake: v.intake,
} as const;

/** The statutory line: established year plus whatever is verified. */
export const statutoryLine = () =>
  [`Est. ${institute.established}`, claims.dteCode && `DTE Code ${claims.dteCode}`, claims.approvals, claims.affiliation]
    .filter(Boolean)
    .join(" · ");
