export type EnquiryValues = {
  name?: string;
  email?: string;
  phone?: string;
  type?: string;
  company?: string;
  message?: string;
};

/** Error values are message keys from ui.ts `form.errors`; the form prints them in the page language. */
export type EnquiryErrors = Partial<Record<keyof EnquiryValues | "form", string>>;

export type EnquiryState =
  | { status: "idle"; values?: EnquiryValues }
  | { status: "sent"; values?: EnquiryValues }
  /** Static preview build (GitHub Pages): valid, but there is no server to deliver it. */
  | { status: "preview"; values?: EnquiryValues }
  | { status: "error"; errors: EnquiryErrors; values: EnquiryValues };

/** The enquiry types the form offers (English values; labels are translated in the page). */
export const ENQUIRY_TYPES = [
  "Landscape design",
  "Landscape contracting",
  "Carpet grass and plant supply",
  "Irrigation and drainage",
  "Maintenance",
  "Pre-qualification",
];

const LIMITS = { name: 120, email: 254, phone: 32, company: 160, message: 4000 } as const;

// Strip control characters (keeps tab and newline in the message) so nothing odd reaches an inbox or a log.
const clean = (v: string, multiline = false) =>
  v.replace(multiline ? /[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g : /[\u0000-\u001F\u007F]/g, "").trim();
const str = (v: FormDataEntryValue | null, multiline = false) => (typeof v === "string" ? clean(v, multiline) : "");

/** True when the hidden honeypot field was filled in: a bot, not a person. */
export const isBot = (data: FormData) => str(data.get("website")) !== "";

/** Reads and validates the enquiry form; returns the values, or an error state to show. */
export function readEnquiry(data: FormData): { values: EnquiryValues; error?: EnquiryState } {
  const values: EnquiryValues = {
    name: str(data.get("name")),
    email: str(data.get("email")),
    phone: str(data.get("phone")),
    type: str(data.get("type")),
    company: str(data.get("company")),
    message: str(data.get("message"), true),
  };

  const errors: EnquiryErrors = {};
  if (!values.name) errors.name = "name";
  if (!values.email) errors.email = "email";
  else if (!/^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/.test(values.email)) errors.email = "emailInvalid";
  if (values.phone && !/^[+\d][\d\s()-]{6,}$/.test(values.phone)) errors.phone = "phone";
  if (!values.type || !ENQUIRY_TYPES.includes(values.type)) errors.type = "type";
  if (!values.message || values.message.length < 10) errors.message = "message";
  for (const key of Object.keys(LIMITS) as (keyof typeof LIMITS)[]) {
    if ((values[key]?.length ?? 0) > LIMITS[key]) errors[key] = "tooLong";
  }

  return Object.keys(errors).length ? { values, error: { status: "error", errors, values } } : { values };
}
