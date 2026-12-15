import { Resend } from "resend";
import { company } from "@/content/site";
import type { EnquiryValues } from "./enquiry";

/**
 * Lead delivery: every enquiry from a person is emailed to the company inboxes. A few simple rules
 * flag likely sales pitches and spam; flagged enquiries still arrive, tagged in the subject, so a
 * mislabelled lead is never lost and an Outlook rule can file the rest.
 * (Bots that fill the hidden honeypot field are dropped earlier, in actions.ts.)
 *
 * Env (Vercel project settings):
 *   RESEND_API_KEY  required in production; without it development pretends it sent and
 *                   production reports a delivery error, so no enquiry is silently lost
 *   ENQUIRY_TO      optional comma-separated inboxes (default company.emails: sales@ and info@)
 *   ENQUIRY_FROM    default "Qatar Canadian website <website@send.qatarcanadian.com>" (domain verified in Resend)
 */

const TO = (process.env.ENQUIRY_TO?.split(",") ?? company.emails).map((s) => s.trim()).filter(Boolean);
const FROM = process.env.ENQUIRY_FROM || "Qatar Canadian website <website@send.qatarcanadian.com>";

export type Verdict = "lead" | "sales_pitch" | "spam";

// People selling to the company rather than buying from it.
const PITCH =
  /\b(seo|search engine optimi[sz]ation|backlinks?|guest posts?|link building|first page of google|rank(ing)? (higher )?on google|google ranking|web ?site (re)?design|web design(er)?|redesign your (web)?site|digital marketing|social media (marketing|management)|marketing agency|lead generation|leads? (list|database)|email list|app development|software development|outsourc\w*|virtual assistants?|white ?label|business loans?|funding offer|merchant cash|we (can|will) help (you|your business)|increase your (sales|traffic|revenue)|i came across your (web)?site|i was (looking at|checking) your (web)?site)\b/i;

// Scams and junk.
const SPAM = /\b(crypto|bitcoin|forex|casino|betting|viagra|cialis|porn|xxx|escort|lottery|inheritance|wire transfer|western union|click here)\b/i;

const LINK = /https?:\/\/|www\.|\b[a-z0-9-]+\.(com|net|org|io|ru|xyz|top|info|biz)\b/gi;
// Qatar enquiries come in Arabic or English; Cyrillic or CJK text is almost always spam here.
const FOREIGN_SCRIPT = /[Ѐ-ӿ一-鿿぀-ヿ가-힯]/;

/** Labels an enquiry with simple rules. When nothing matches, it is a lead. */
export function screen(v: EnquiryValues): { verdict: Verdict; reason: string } {
  const text = `${v.name}\n${v.company ?? ""}\n${v.message ?? ""}`;
  const links = text.match(LINK)?.length ?? 0;

  const spamWord = text.match(SPAM)?.[0];
  if (spamWord) return { verdict: "spam", reason: `contains "${spamWord}"` };
  if (links >= 3) return { verdict: "spam", reason: `${links} links in the message` };
  if (FOREIGN_SCRIPT.test(text)) return { verdict: "spam", reason: "written in a script other than Arabic or English" };

  const pitchWord = text.match(PITCH)?.[0];
  if (pitchWord) return { verdict: "sales_pitch", reason: `mentions "${pitchWord}"` };

  return { verdict: "lead", reason: "no spam or sales signals" };
}

const TAG: Record<Verdict, string> = { lead: "", sales_pitch: "[Filtered: sales pitch] ", spam: "[Filtered: spam] " };

/** Emails the enquiry to the company inboxes. Returns false when it could not be sent. */
export async function deliver(v: EnquiryValues, lang: string): Promise<boolean> {
  const key = process.env.RESEND_API_KEY;
  if (!key) {
    if (process.env.NODE_ENV !== "production") return true;
    console.error("[enquiry] RESEND_API_KEY is not set; enquiry not delivered");
    return false;
  }
  const { verdict, reason } = screen(v);
  const who = v.company ? `${v.name} (${v.company})` : v.name;
  const subject = `${TAG[verdict]}Website enquiry: ${v.type} from ${who}`.slice(0, 200);
  const text = [
    `New enquiry from qatarcanadian.com`,
    ``,
    `Name:     ${v.name}`,
    `Company:  ${v.company || "-"}`,
    `Email:    ${v.email}`,
    `Phone:    ${v.phone || "-"}`,
    `Type:     ${v.type}`,
    `Language: ${lang === "ar" ? "Arabic" : "English"}`,
    ``,
    `Message:`,
    v.message ?? "",
    ``,
    `---`,
    `Screening: ${verdict.replace("_", " ")} (${reason})`,
    `Reply to this email to answer ${v.name} directly.`,
  ].join("\n");

  const { error } = await new Resend(key).emails.send({ from: FROM, to: TO, replyTo: v.email, subject, text });
  if (error) {
    console.error("[enquiry] email failed", { name: error.name });
    return false;
  }
  console.info("[enquiry] delivered", { type: v.type, verdict, receivedAt: new Date().toISOString() });
  return true;
}
