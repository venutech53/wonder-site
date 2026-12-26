// Private hire enquiries → email to Wonder via Resend (https://resend.com).
// Env: RESEND_API_KEY, ENQUIRY_TO_EMAIL (default hello@wonder.lk),
//      ENQUIRY_FROM_EMAIL (a sender on a domain verified in Resend).
// Without RESEND_API_KEY the route answers 503 and the form points people to WhatsApp.
import { contact } from "@/lib/content";
import { emptyEnquiry, formatEnquiryDate, validateEnquiry, type Enquiry } from "@/lib/enquiry";

const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);

// Keep only known fields, as strings (spaces as a string array).
function parse(body: unknown): Enquiry | null {
  if (typeof body !== "object" || body === null) return null;
  const raw = body as Record<string, unknown>;
  const out = { ...emptyEnquiry };
  for (const key of Object.keys(emptyEnquiry) as (keyof Enquiry)[]) {
    const v = raw[key];
    if (key === "spaces") {
      if (!Array.isArray(v) || !v.every((s) => typeof s === "string")) return null;
      out.spaces = v as string[];
    } else if (v !== undefined) {
      if (typeof v !== "string") return null;
      out[key] = v;
    }
  }
  return out;
}

export async function POST(request: Request) {
  let enquiry: Enquiry | null = null;
  try {
    enquiry = parse(await request.json());
  } catch {
    enquiry = null;
  }
  if (!enquiry || Object.keys(validateEnquiry(enquiry)).length > 0) {
    return Response.json({ error: "invalid" }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.ENQUIRY_FROM_EMAIL;
  if (!apiKey || !from) return Response.json({ error: "not_configured" }, { status: 503 });

  const rows: [string, string][] = [
    ["Name", enquiry.name],
    ["Company", enquiry.company || "—"],
    ["Email", enquiry.email],
    ["Phone / WhatsApp", enquiry.phone],
    ["Type of event", enquiry.eventType],
    ["Preferred date", formatEnquiryDate(enquiry.date)],
    ["Second option", enquiry.altDate ? formatEnquiryDate(enquiry.altDate) : "—"],
    ["Time (incl. set-up & clearing)", `${enquiry.startTime} – ${enquiry.endTime}`],
    ["Guests", enquiry.guests],
    ["Ticket price", enquiry.ticketPrice || "—"],
    ["Spaces", enquiry.spaces.join(", ")],
    ["Coffee & snacks", enquiry.catering],
    ["Anything else", enquiry.notes || "—"],
  ];
  const html = `<h2>New private hire enquiry</h2><table cellpadding="6" style="border-collapse:collapse">${rows
    .map(
      ([k, v]) =>
        `<tr><td style="color:#6b6a5e;vertical-align:top">${escapeHtml(k)}</td><td style="white-space:pre-wrap">${escapeHtml(v)}</td></tr>`
    )
    .join("")}</table>`;
  const text = rows.map(([k, v]) => `${k}: ${v}`).join("\n");

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [process.env.ENQUIRY_TO_EMAIL || contact.email],
        reply_to: enquiry.email,
        subject: `Private hire enquiry: ${enquiry.eventType}, ${formatEnquiryDate(enquiry.date)} (${enquiry.name})`,
        html,
        text,
      }),
    });
    if (!res.ok) return Response.json({ error: "send_failed" }, { status: 502 });
  } catch {
    return Response.json({ error: "send_failed" }, { status: 502 });
  }
  return Response.json({ ok: true });
}
