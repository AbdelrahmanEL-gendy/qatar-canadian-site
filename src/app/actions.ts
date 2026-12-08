"use server";

import { headers } from "next/headers";
import { isBot, readEnquiry, type EnquiryState } from "@/lib/enquiry";

// Simple per-IP limit: 5 enquiries per 10 minutes per server instance. A shared store (Redis/KV)
// should replace it once the site runs on more than one instance.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW_MS);
  recent.push(now);
  hits.set(ip, recent);
  if (hits.size > 5000) for (const [k, v] of hits) if (v.every((t) => now - t >= WINDOW_MS)) hits.delete(k);
  return recent.length > MAX_PER_WINDOW;
}

export async function submitEnquiry(_prev: EnquiryState, data: FormData): Promise<EnquiryState> {
  // Bots that fill the hidden field get the normal thank-you, so they learn nothing.
  if (isBot(data)) return { status: "sent" };

  const { values, error } = readEnquiry(data);
  if (error) return error;

  const h = await headers();
  const ip = h.get("x-forwarded-for")?.split(",")[0]?.trim() || h.get("x-real-ip") || "unknown";
  if (limited(ip)) return { status: "error", errors: { form: "rate" }, values };

  // TODO: deliver to the company inbox (email provider or CRM) once chosen.
  // Log only that an enquiry arrived: personal data stays out of server logs (see the privacy policy).
  console.info("[enquiry] received", { type: values.type, receivedAt: new Date().toISOString() });
  return { status: "sent" };
}
