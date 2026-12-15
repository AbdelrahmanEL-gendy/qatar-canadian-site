"use server";

import { headers } from "next/headers";
import { company } from "@/content/site";
import { isBot, readEnquiry, type EnquiryState, type EnquiryValues } from "@/lib/enquiry";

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

  const delivered = await deliver(values);
  // Log only the outcome: personal data stays out of server logs (see the privacy policy).
  console.info("[enquiry]", { type: values.type, delivered, receivedAt: new Date().toISOString() });
  if (!delivered) return { status: "error", errors: { form: "delivery" }, values };
  return { status: "sent" };
}

/*
  Email delivery through Resend's HTTP API (no SDK). Environment, set on the host:
  - RESEND_API_KEY: required in production. Without it, development logs and pretends it sent;
    production reports a delivery error so no enquiry is silently lost.
  - ENQUIRY_FROM: a sender on a domain verified in Resend, e.g. "Qatar Canadian website <website@qatarcanadian.com>".
  - ENQUIRY_TO: optional comma-separated override of the inboxes (defaults to company.emails).
  Reply-To is the visitor's address, so answering the email replies to them directly.
*/
async function deliver(v: EnquiryValues): Promise<boolean> {
  const key = process.env.RESEND_API_KEY;
  if (!key) return process.env.NODE_ENV !== "production";

  const to = (process.env.ENQUIRY_TO?.split(",") ?? company.emails).map((s) => s.trim()).filter(Boolean);
  const from = process.env.ENQUIRY_FROM ?? "Qatar Canadian website <website@qatarcanadian.com>";
  const text = [
    `Enquiry type: ${v.type}`,
    `Name: ${v.name}`,
    `Email: ${v.email}`,
    `Phone: ${v.phone || "not given"}`,
    `Company: ${v.company || "not given"}`,
    "",
    v.message ?? "",
  ].join("\n");

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to,
        reply_to: v.email,
        subject: `Website enquiry: ${v.type} from ${v.name}`,
        text,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    return res.ok;
  } catch {
    return false;
  }
}
