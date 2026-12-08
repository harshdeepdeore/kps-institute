"use client";

import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { programmes } from "@/content/programmes";
import { institute } from "@/content/institute";
import {
  cities,
  enquiryFields,
  validateEnquiry,
  years,
  type Enquiry,
  type EnquiryErrors,
  type EnquiryField,
} from "@/lib/enquiry";
import { Arrow } from "@/components/ui/primitives";

type Status = "idle" | "sending" | "sent" | "error" | "unavailable";

export function EnquiryForm() {
  const id = useId();
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const formRef = useRef<HTMLFormElement>(null);

  // "Enquire about MBA" links land on #enquire-mba: preselect that programme.
  useEffect(() => {
    const apply = () => {
      const code = window.location.hash.replace("#enquire-", "").toUpperCase();
      const match = programmes.find((p) => p.code === code);
      const select = formRef.current?.querySelector<HTMLSelectElement>('select[name="programme"]');
      if (match && select) select.value = match.code;
    };
    apply();
    window.addEventListener("hashchange", apply);
    return () => window.removeEventListener("hashchange", apply);
  }, [status]);

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const fd = new FormData(form);
    const data = Object.fromEntries(enquiryFields.map((f) => [f, String(fd.get(f) ?? "")])) as Enquiry;

    const found = validateEnquiry(data);
    setErrors(found);
    const first = enquiryFields.find((f) => found[f]);
    if (first) {
      form.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    setStatus("sending");
    try {
      const res = await fetch("/api/enquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, website: String(fd.get("website") ?? "") }),
      });
      if (res.status === 422) {
        const body = (await res.json()) as { errors?: EnquiryErrors };
        setErrors(body.errors ?? {});
        setStatus("idle");
        return;
      }
      if (res.status === 503) return setStatus("unavailable");
      if (!res.ok) throw new Error(String(res.status));
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  const fieldProps = (name: EnquiryField) => ({
    id: `${id}-${name}`,
    name,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `${id}-${name}-error` : undefined,
    onChange: () => errors[name] && setErrors((e) => ({ ...e, [name]: undefined })),
  });

  if (status === "sent") {
    return (
      <div role="status" tabIndex={-1} className="border-t-2 border-navy pt-8">
        <p className="label text-gold-ink">Enquiry received</p>
        <p className="mt-4 font-serif text-h3 text-navy">Thank you. The admissions office will be in touch.</p>
        <p className="mt-4 text-ink-muted">
          For anything urgent, call {institute.contact.admissions[0]} or email {institute.contact.email}.
        </p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-8 border-b border-navy/30 pb-1 text-[0.95rem] font-medium text-navy hover:border-navy"
        >
          Send another enquiry
        </button>
      </div>
    );
  }

  return (
    <form ref={formRef} onSubmit={onSubmit} noValidate aria-labelledby={`${id}-title`}>
      <p id={`${id}-title`} className="font-serif text-h3 text-navy">
        Admission enquiry
      </p>
      <p className="mt-2 text-[0.95rem] text-ink-muted">All fields are required.</p>

      {/* Honeypot — hidden from people and assistive technology */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-0 w-0 overflow-hidden">
        <label>
          Website
          <input type="text" name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="mt-10 grid gap-x-8 gap-y-8 sm:grid-cols-2">
        <TextField label="Candidate name" autoComplete="name" error={errors.candidate} {...fieldProps("candidate")} />
        <TextField label="Parent / guardian name" autoComplete="off" error={errors.parent} {...fieldProps("parent")} />
        <TextField
          label="Mobile number"
          type="tel"
          inputMode="tel"
          autoComplete="tel-national"
          placeholder="10-digit mobile"
          error={errors.mobile}
          {...fieldProps("mobile")}
        />
        <SelectField label="City" error={errors.city} options={cities.map((c) => ({ value: c, label: c }))} {...fieldProps("city")} />
        <SelectField
          label="Programme"
          error={errors.programme}
          options={programmes.map((p) => ({ value: p.code, label: `${p.code} — ${p.title.replace(/^(Master|Bachelor) of /, "")}` }))}
          {...fieldProps("programme")}
        />
        <SelectField
          label="Year of admission"
          error={errors.year}
          options={years.map((y) => ({ value: y.value, label: y.label }))}
          {...fieldProps("year")}
        />
      </div>

      <p className="mt-8 text-[0.85rem] text-ink-muted">
        By submitting, you agree to be contacted by the KPS admissions office about this enquiry.
      </p>

      <button
        type="submit"
        disabled={status === "sending"}
        className="group mt-6 inline-flex min-h-13 w-full items-center justify-between gap-6 bg-navy px-6 py-3 text-[1rem] font-medium text-paper transition-colors hover:bg-navy-deep disabled:cursor-wait disabled:opacity-70 sm:w-auto sm:min-w-72"
      >
        {status === "sending" ? "Sending…" : "Submit enquiry"}
        <Arrow className="transition-transform group-hover:translate-x-1" />
      </button>

      <div aria-live="polite" className="mt-6 text-[0.95rem]">
        {status === "error" && (
          <p className="border-l-2 border-[#9b2c2c] pl-4 text-ink">
            Your enquiry could not be sent. Please try again, or call {institute.contact.admissions[0]}.
          </p>
        )}
        {status === "unavailable" && (
          <p className="border-l-2 border-gold pl-4 text-ink">
            Online enquiries are temporarily unavailable. Please call {institute.contact.admissions[0]} or email{" "}
            <a className="underline" href={`mailto:${institute.contact.email}`}>
              {institute.contact.email}
            </a>
            .
          </p>
        )}
      </div>
    </form>
  );
}

/* ── Fields ───────────────────────────────────────────────── */

const control =
  "mt-2 block w-full border-0 border-b border-ink/30 bg-transparent px-0 py-2.5 text-[1.02rem] text-ink placeholder:text-ink-muted/60 transition-colors focus:border-navy focus:ring-0 focus-visible:outline-none aria-invalid:border-[#9b2c2c]";

type Common = { label: string; error?: string; id: string; name: string };

function FieldShell({ label, error, id, children }: { label: string; error?: string; id: string; children: React.ReactNode }) {
  return (
    <div>
      <label htmlFor={id} className="label text-ink-muted">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-2 text-[0.85rem] text-[#9b2c2c]">
          {error}
        </p>
      )}
    </div>
  );
}

function TextField({ label, error, ...props }: Common & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <FieldShell label={label} error={error} id={props.id}>
      <input type="text" required className={control} {...props} />
    </FieldShell>
  );
}

function SelectField({
  label,
  error,
  options,
  ...props
}: Common & { options: { value: string; label: string }[] } & React.SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <FieldShell label={label} error={error} id={props.id}>
      <div className="relative">
        <select required defaultValue="" className={`${control} appearance-none pr-8`} {...props}>
          <option value="" disabled>
            Select
          </option>
          {options.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
        <svg
          aria-hidden="true"
          viewBox="0 0 12 12"
          className="pointer-events-none absolute top-1/2 right-1 size-3 -translate-y-1/2 text-navy"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.4"
        >
          <path d="m2 4 4 4 4-4" />
        </svg>
      </div>
    </FieldShell>
  );
}
