/** Shared enquiry validation, used by the form (client) and the API route (server). */
export const cities = [
  "Pune",
  "Mumbai",
  "Nashik",
  "Chhatrapati Sambhajinagar",
  "Satara",
  "Sangli",
  "Kolhapur",
  "Latur",
  "Raigad",
] as const;

export const programmeCodes = ["MBA", "MCA", "BBA", "BCA"] as const;

export const years = [
  { value: "FY", label: "First year (F.Y.)" },
  { value: "SY", label: "Second year (S.Y.)" },
  { value: "TY", label: "Third year (T.Y.)" },
] as const;

export type EnquiryField = "candidate" | "parent" | "mobile" | "city" | "programme" | "year";
export type Enquiry = Record<EnquiryField, string>;
export type EnquiryErrors = Partial<Record<EnquiryField, string>>;

export const enquiryFields: EnquiryField[] = ["candidate", "parent", "mobile", "city", "programme", "year"];

/** Strips spaces, dashes and a leading +91 / 91 / 0. */
export const normaliseMobile = (v: string) =>
  v.replace(/[^0-9]/g, "").replace(/^(91|0)(?=[0-9]{10}$)/, "");

const name = (v: string) => v.trim().length >= 2 && v.trim().length <= 80;

export function validateEnquiry(data: Enquiry): EnquiryErrors {
  const e: EnquiryErrors = {};
  if (!name(data.candidate)) e.candidate = "Enter the candidate’s full name.";
  if (!name(data.parent)) e.parent = "Enter the parent’s or guardian’s name.";
  if (!/^[6-9][0-9]{9}$/.test(normaliseMobile(data.mobile))) e.mobile = "Enter a valid 10-digit Indian mobile number.";
  if (!(cities as readonly string[]).includes(data.city)) e.city = "Choose a city.";
  if (!(programmeCodes as readonly string[]).includes(data.programme)) e.programme = "Choose a programme.";
  if (!years.some((y) => y.value === data.year)) e.year = "Choose the year of admission.";
  return e;
}
