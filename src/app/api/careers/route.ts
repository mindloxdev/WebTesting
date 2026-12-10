import nodemailer from "nodemailer";
import { z } from "zod";
import {
  CONSENT_TEXT,
  CONSENT_VERSION,
  EXPERIENCE_BANDS,
  ROLE_OPTIONS,
  WORK_PREFERENCES,
} from "@/data/jobs";
import { CONTACT } from "@/data/site";
import { ALLOWED_LABEL, MAX_FILE_BYTES, checkFile } from "@/lib/attachment";
import {
  MIN_FILL_MS,
  clientIp,
  createRateLimiter,
  fieldErrors,
  json,
  methodNotAllowed,
  multiLine,
  optionalUrl,
  singleLine,
} from "@/lib/form-guard";

/**
 * Job application endpoint — the form on /careers.
 *
 * Accepts multipart/form-data with one optional resume. The file is never
 * written to disk and never served back: it is validated, streamed into the
 * notification email, and forgotten. There is no stored object for anyone to
 * fetch later, which is what keeps a public upload path on a marketing site
 * defensible. See src/lib/attachment.ts for the limits.
 *
 * The consent checkbox is revalidated here, not just in the browser. A
 * client-side `required` is a convenience, not a control — the authorization
 * to call, email, or text someone about recruitment is the one field an
 * application must not be able to arrive without. The exact sentence agreed
 * to, its version, the timestamp, and the originating IP go into the
 * notification, because a record saying "consented" that cannot say *what*
 * was consented to is not a record.
 *
 * Server-only. Secrets are read from process.env inside the handler and never
 * imported into a client component. Reuses the lead form's SMTP account:
 *   LEAD_SMTP_HOST, LEAD_SMTP_PORT, LEAD_SMTP_USER, LEAD_SMTP_PASS
 *   CAREERS_TO — where applications are delivered (defaults to LEAD_TO, then CONTACT.email)
 *   LEAD_FROM  — envelope sender (defaults to LEAD_SMTP_USER)
 *
 * With SMTP unconfigured it answers 503 { configured: false } and the browser
 * opens the applicant's mail client with the details prefilled, so nobody's
 * application is silently dropped.
 */

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Tighter than the lead form: nobody applies for a job ten times in ten minutes. */
const rateLimited = createRateLimiter({ windowMs: 10 * 60 * 1000, max: 5 });

/** Text fields plus one resume, with headroom for multipart framing. */
const MAX_REQUEST_BYTES = MAX_FILE_BYTES + 64 * 1024;

const oneOf = (values: readonly string[], label: string) =>
  singleLine(200).refine((v) => values.includes(v), { message: `Choose a valid ${label}.` });

const ApplicationSchema = z.object({
  name: singleLine(120).pipe(z.string().min(1, "Your name is required.")),
  email: singleLine(254).pipe(z.email("Enter a valid email address.")),
  /**
   * Required, unlike on the lead form: the consent sentence authorizes contact
   * by phone and text, so a submission with no number records an authorization
   * that cannot be used. Format is deliberately not policed beyond length —
   * international and extension formats vary more than any regex worth
   * shipping, and a recruiter can read what was typed.
   */
  phone: singleLine(40).pipe(z.string().min(7, "A phone number we can reach you on is required.")),
  location: singleLine(120).pipe(z.string().min(2, "Tell us the city and state you are based in.")),
  role: oneOf(ROLE_OPTIONS, "role"),
  workPreference: oneOf(WORK_PREFERENCES, "work preference"),
  experience: oneOf(EXPERIENCE_BANDS, "experience range"),
  certifications: singleLine(160).optional().default(""),
  systems: singleLine(200).optional().default(""),
  link: optionalUrl(300),
  note: multiLine(2000).optional().default(""),
  /**
   * The consent checkbox. `literal("true")` rather than a coerced boolean on
   * purpose: an absent field, "false", "0" or anything else is a rejection,
   * not a falsy default.
   */
  consent: z.literal("true", { message: "Please agree to the Job Application Disclaimer so we can contact you about the role." }),
  page: singleLine(300).optional().default(""),
  /** Honeypot. Real applicants never see or fill this. */
  website: z.string().max(200).optional().default(""),
  /** Milliseconds spent on the form, measured client-side. */
  elapsedMs: z.number().int().nonnegative().max(86_400_000).optional().default(0),
});

export async function POST(req: Request) {
  // 1. Size cap, before reading anything.
  const declared = Number(req.headers.get("content-length") ?? 0);
  if (declared > MAX_REQUEST_BYTES) {
    return json(
      { ok: false, error: "That upload is too large.", fields: { file: `Keep the file under ${Math.round(MAX_FILE_BYTES / (1024 * 1024))} MB.` } },
      413,
    );
  }

  // 2. Rate limit per IP.
  const ip = clientIp(req);
  if (rateLimited(ip)) {
    return json({ ok: false, error: "Too many applications from this connection. Please try again later." }, 429);
  }

  // 3. Parse the multipart body.
  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return json({ ok: false, error: "Invalid request." }, 400);
  }

  const text = (key: string) => {
    const v = form.get(key);
    return typeof v === "string" ? v : "";
  };

  // 4. Validate.
  const result = ApplicationSchema.safeParse({
    name: text("name"),
    email: text("email"),
    phone: text("phone"),
    location: text("location"),
    role: text("role"),
    workPreference: text("workPreference"),
    experience: text("experience"),
    certifications: text("certifications"),
    systems: text("systems"),
    link: text("link"),
    note: text("note"),
    consent: text("consent"),
    page: text("page"),
    website: text("website"),
    elapsedMs: Number(text("elapsedMs")) || 0,
  });
  if (!result.success) {
    return json({ ok: false, error: "Please check the highlighted fields.", fields: fieldErrors(result.error.issues) }, 400);
  }
  const app = result.data;

  // 5. Bot checks — accept silently so automation learns nothing.
  if (app.website.trim()) return json({ ok: true }, 200);
  if (app.elapsedMs > 0 && app.elapsedMs < MIN_FILL_MS) return json({ ok: true }, 200);

  // 6. Resume, if one came with the application.
  const upload = form.get("file");
  let attachment: { filename: string; content: Buffer } | null = null;

  if (upload && typeof upload !== "string" && upload.size > 0) {
    const verdict = checkFile({ name: upload.name, type: upload.type, size: upload.size });
    if (!verdict.ok) {
      return json({ ok: false, error: verdict.error, fields: { file: verdict.error } }, 400);
    }
    const bytes = Buffer.from(await upload.arrayBuffer());
    // Re-check after reading: `size` is client-reported until this point.
    if (bytes.byteLength > MAX_FILE_BYTES) {
      return json(
        { ok: false, error: "That upload is too large.", fields: { file: `Keep the file under ${Math.round(MAX_FILE_BYTES / (1024 * 1024))} MB.` } },
        413,
      );
    }
    attachment = { filename: verdict.filename, content: bytes };
  }

  // 7. Delivery.
  const host = process.env.LEAD_SMTP_HOST;
  const user = process.env.LEAD_SMTP_USER;
  const pass = process.env.LEAD_SMTP_PASS;
  if (!host || !user || !pass) {
    console.error("[careers] SMTP is not configured — application not delivered");
    return json({ ok: false, configured: false }, 503);
  }

  const port = Number(process.env.LEAD_SMTP_PORT ?? 587);
  const to = process.env.CAREERS_TO ?? process.env.LEAD_TO ?? CONTACT.email;
  const from = process.env.LEAD_FROM ?? user;

  const receivedAt = new Date().toISOString();

  const body = [
    "New job application",
    "",
    `Role:              ${app.role}`,
    `Name:              ${app.name}`,
    `Email:             ${app.email}`,
    `Phone:             ${app.phone}`,
    `Based in:          ${app.location}`,
    `Work preference:   ${app.workPreference}`,
    `Experience:        ${app.experience}`,
    `Certifications:    ${app.certifications || "—"}`,
    `Systems:           ${app.systems || "—"}`,
    `Link:              ${app.link || "—"}`,
    `Resume:            ${attachment ? `${attachment.filename} (${Math.round(attachment.content.byteLength / 1024)} KB, attached)` : "not attached"}`,
    "",
    ...(app.note ? ["Notes", "-----", app.note, ""] : []),
    "Recruitment contact consent",
    "---------------------------",
    `Agreed:   yes (checkbox ticked before submission)`,
    `Version:  ${CONSENT_VERSION}`,
    `Statement: ${CONSENT_TEXT}`,
    `Timestamp: ${receivedAt}`,
    `From IP:   ${ip}`,
    `On page:   ${app.page || "—"}`,
    "",
    "Keep this consent record with the application. If the applicant replies STOP to a text or asks to be",
    "removed, honor it and delete the record on request.",
    "",
    ...(attachment ? [`Attachments come from the public form: treat as untrusted (${ALLOWED_LABEL} only, scanned by your mail provider).`] : []),
  ].join("\n");

  try {
    const transport = nodemailer.createTransport({
      host,
      port,
      secure: port === 465,
      auth: { user, pass },
    });
    await transport.sendMail({
      from,
      to,
      replyTo: app.email,
      // Static subject: no user input reaches a mail header.
      subject: "New job application — Mindlox AI website",
      text: body,
      ...(attachment ? { attachments: [attachment] } : {}),
    });
    return json({ ok: true }, 200);
  } catch (err) {
    // Log a short, redacted summary. Never the transport config or credentials.
    const reason = err instanceof Error ? `${err.name}: ${err.message}` : "unknown error";
    console.error(`[careers] delivery failed — ${reason}`);
    return json({ ok: false, error: "We could not send your application just now. Please email us directly." }, 502);
  }
}

/* Method restriction. No CORS headers are set, so browsers keep this same-origin. */
export const GET = methodNotAllowed;
export const PUT = methodNotAllowed;
export const PATCH = methodNotAllowed;
export const DELETE = methodNotAllowed;
export const HEAD = methodNotAllowed;
