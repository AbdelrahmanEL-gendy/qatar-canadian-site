"use server";

import { readEnquiry, type EnquiryState } from "@/lib/enquiry";

export async function submitEnquiry(_prev: EnquiryState, data: FormData): Promise<EnquiryState> {
  const { values, error } = readEnquiry(data);
  if (error) return error;

  // TODO: deliver to the company inbox (email provider or CRM) once chosen.
  console.info("[enquiry]", { ...values, receivedAt: new Date().toISOString() });
  return { status: "sent" };
}
