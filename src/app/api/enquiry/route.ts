import { NextResponse } from "next/server";
import { enquiryFields, normaliseMobile, validateEnquiry, type Enquiry } from "@/lib/enquiry";

/**
 * POST /api/enquiry
 * Validates the admission enquiry on the server, then forwards it as JSON to
 * ENQUIRY_WEBHOOK_URL (a CRM, Google Apps Script, Zapier/Make hook, or similar).
 *
 * - 201 { ok: true }                    delivered
 * - 422 { ok: false, errors }           invalid input
 * - 503 { ok: false, reason }           no destination configured (production)
 * - 502 { ok: false, reason }           destination rejected the submission
 *
 * In development without a webhook, submissions are logged to the server console and
 * accepted, so the full form flow can be tested locally.
 */
export async function POST(request: Request) {
  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, reason: "invalid-json" }, { status: 400 });
  }

  // Honeypot: real visitors never fill this hidden field.
  if (typeof body.website === "string" && body.website.trim() !== "") {
    return NextResponse.json({ ok: true }, { status: 201 });
  }

  const data = Object.fromEntries(
    enquiryFields.map((f) => [f, typeof body[f] === "string" ? (body[f] as string).slice(0, 200) : ""]),
  ) as Enquiry;

  const errors = validateEnquiry(data);
  if (Object.keys(errors).length) {
    return NextResponse.json({ ok: false, errors }, { status: 422 });
  }

  const payload = {
    ...data,
    candidate: data.candidate.trim(),
    parent: data.parent.trim(),
    mobile: normaliseMobile(data.mobile),
    source: "kpsinstitute.org/home",
    receivedAt: new Date().toISOString(),
  };

  const webhook = process.env.ENQUIRY_WEBHOOK_URL;
  if (!webhook) {
    if (process.env.NODE_ENV !== "production") {
      console.info("[enquiry] (development, no ENQUIRY_WEBHOOK_URL set)", payload);
      return NextResponse.json({ ok: true, dev: true }, { status: 201 });
    }
    return NextResponse.json({ ok: false, reason: "not-configured" }, { status: 503 });
  }

  try {
    const res = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(8000),
    });
    if (!res.ok) throw new Error(`Webhook responded ${res.status}`);
  } catch (err) {
    console.error("[enquiry] delivery failed", err);
    return NextResponse.json({ ok: false, reason: "delivery-failed" }, { status: 502 });
  }

  return NextResponse.json({ ok: true }, { status: 201 });
}
