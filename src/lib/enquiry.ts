export type EnquiryValues = {
  name?: string;
  email?: string;
  phone?: string;
  type?: string;
  company?: string;
  message?: string;
};

export type EnquiryState =
  | { status: "idle"; values?: EnquiryValues }
  | { status: "sent"; values?: EnquiryValues }
  /** Static preview build (GitHub Pages): valid, but there is no server to deliver it. */
  | { status: "preview"; values?: EnquiryValues }
  | { status: "error"; errors: Partial<Record<keyof EnquiryValues, string>>; values: EnquiryValues };

const str = (v: FormDataEntryValue | null) => (typeof v === "string" ? v.trim() : "");

/** Reads and validates the enquiry form; returns the values, or an error state to show. */
export function readEnquiry(data: FormData): { values: EnquiryValues; error?: EnquiryState } {
  const values: EnquiryValues = {
    name: str(data.get("name")),
    email: str(data.get("email")),
    phone: str(data.get("phone")),
    type: str(data.get("type")),
    company: str(data.get("company")),
    message: str(data.get("message")),
  };

  const errors: Partial<Record<keyof EnquiryValues, string>> = {};
  if (!values.name) errors.name = "Enter your name.";
  if (!values.email) errors.email = "Enter an email address so we can reply.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) errors.email = "That email address looks incomplete.";
  if (values.phone && !/^[+\d][\d\s()-]{6,}$/.test(values.phone)) errors.phone = "Use digits, spaces and an optional +.";
  if (!values.type) errors.type = "Choose the kind of enquiry.";
  if (!values.message || values.message.length < 10) errors.message = "Tell us a little about the site and scope.";

  return Object.keys(errors).length ? { values, error: { status: "error", errors, values } } : { values };
}
