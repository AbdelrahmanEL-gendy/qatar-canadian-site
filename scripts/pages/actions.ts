// Static-export stand-in for src/app/actions.ts, copied over it by scripts/pages/prepare.mjs.
// GitHub Pages has no server, so the form validates in the browser and says plainly that
// the preview cannot deliver the enquiry.
import { isBot, readEnquiry, type EnquiryState } from "@/lib/enquiry";

export async function submitEnquiry(_prev: EnquiryState, data: FormData): Promise<EnquiryState> {
  if (isBot(data)) return { status: "preview" };
  const { error } = readEnquiry(data);
  return error ?? { status: "preview" };
}
