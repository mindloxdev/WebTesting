"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check, Lock, Mail, Paperclip, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import {
  CONSENT_LINK_TEXT,
  CONSENT_PREFIX,
  CONSENT_SUFFIX,
  EXPERIENCE_BANDS,
  ROLE_OPTIONS,
  WORK_PREFERENCES,
} from "@/data/jobs";
import { CONTACT } from "@/data/site";
import { ACCEPT_ATTR, ALLOWED_LABEL, MAX_FILE_BYTES } from "@/lib/attachment";
import { EASE } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { MagneticButton } from "@/components/ui/MagneticButton";

/**
 * Everything the form owns. `role` is deliberately absent: it lives in the
 * board above, so a card's Apply button can set it, and mirroring it here
 * would mean two sources of truth for one dropdown.
 */
type Answers = {
  name: string;
  email: string;
  phone: string;
  location: string;
  workPreference: string;
  experience: string;
  certifications: string;
  systems: string;
  link: string;
  note: string;
};

const EMPTY: Answers = {
  name: "",
  email: "",
  phone: "",
  location: "",
  workPreference: WORK_PREFERENCES[3],
  experience: EXPERIENCE_BANDS[1],
  certifications: "",
  systems: "",
  link: "",
  note: "",
};

/** How the application was delivered: by the site's endpoint, or the visitor's mail app. */
type Delivery = "sent" | "mail-app";

/**
 * Fallback when the mail endpoint is not configured, matching the lead and
 * pitch forms. The consent sentence is not reproduced here on purpose: a
 * mailto body is typed by the sender, so it is their own email, not a consent
 * record we could stand behind. Anyone arriving by this path is asked for
 * consent again by the recruiter.
 */
function mailtoFor(a: Answers, role: string) {
  const body = [
    `Role: ${role}`,
    "",
    `Name: ${a.name}`,
    `Email: ${a.email}`,
    `Phone: ${a.phone}`,
    `Location: ${a.location}`,
    `Work preference: ${a.workPreference}`,
    `Experience: ${a.experience}`,
    `Certifications: ${a.certifications || "—"}`,
    `Systems: ${a.systems || "—"}`,
    `Link: ${a.link || "—"}`,
    ...(a.note ? ["", "Notes:", a.note] : []),
    "",
    "My resume is attached.",
  ].join("\n");
  return `mailto:${CONTACT.email}?subject=${encodeURIComponent(`Application — ${role}`)}&body=${encodeURIComponent(body)}`;
}

const FieldError = ({ message }: { message?: string }) =>
  message ? (
    <p role="alert" className="mt-1.5 text-sm text-negative">
      {message}
    </p>
  ) : null;

const label = "block font-mono text-[11px] uppercase tracking-[0.12em] text-fg-3";
const field =
  "mt-2 w-full rounded-xl border border-line bg-bg px-4 py-3 text-[15px] text-fg outline-none transition-colors placeholder:text-fg-3/70 focus:border-accent";

type Props = {
  className?: string;
  /** Selected role, owned by the board so a card's Apply button can set it. */
  role: string;
  onRoleChange: (role: string) => void;
  /** Anchor the disclaimer link points at. */
  disclaimerHref?: string;
};

/**
 * Job application form.
 *
 * One screen rather than the lead form's steps: an applicant arrives already
 * decided, and a wizard would be friction instead of reassurance.
 *
 * The resume is posted as multipart and goes straight into the notification
 * email — never written to disk, never served back, so there is no uploaded
 * object on a public site for anyone to reach. See src/lib/attachment.ts.
 *
 * The consent checkbox is required here *and* revalidated on the server: the
 * authorization to call, email, and text someone about recruitment is the one
 * field a submission must not be able to arrive without.
 */
export function JobApplicationForm({ className, role, onRoleChange, disclaimerHref = "#disclaimer" }: Props) {
  const [a, setA] = useState<Answers>(EMPTY);
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState(""); // honeypot
  const [sending, setSending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [done, setDone] = useState<Delivery | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [sentWithFile, setSentWithFile] = useState(false);
  const fileInput = useRef<HTMLInputElement>(null);

  // Stamped on mount, not during render: feeds the server's minimum fill-time check.
  const openedAt = useRef(0);
  useEffect(() => {
    openedAt.current = Date.now();
  }, []);

  const set = (key: keyof Answers) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    setA((s) => ({ ...s, [key]: e.target.value }));

  const clearFile = () => {
    setFile(null);
    // Reset the input too, or picking the same file again fires no change event.
    if (fileInput.current) fileInput.current.value = "";
  };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (sending) return;
    if (!consent) {
      setFieldErrors({ consent: "Please agree to the Job Application Disclaimer so we can contact you about the role." });
      return;
    }
    setSending(true);
    setError(null);
    setFieldErrors({});
    try {
      // multipart, not JSON: the resume rides along with the fields.
      // The browser sets Content-Type (with the boundary) itself.
      const payload = new FormData();
      for (const [k, v] of Object.entries(a)) payload.append(k, v);
      payload.append("role", role);
      payload.append("consent", "true");
      payload.append("website", website);
      payload.append("elapsedMs", String(Date.now() - openedAt.current));
      payload.append("page", typeof window !== "undefined" ? window.location.href : "");
      if (file) payload.append("file", file);

      const res = await fetch("/api/careers", { method: "POST", body: payload });
      if (res.ok) {
        setSentWithFile(file !== null);
        setDone("sent");
        return;
      }
      const data = (await res.json().catch(() => ({}))) as {
        configured?: boolean;
        error?: string;
        fields?: Record<string, string>;
      };
      if (res.status === 503 && data.configured === false) {
        window.location.href = mailtoFor(a, role);
        setDone("mail-app");
        return;
      }
      if (data.fields) setFieldErrors(data.fields);
      setError(data.error ?? "Something went wrong. Please try again or email us directly.");
    } catch {
      setError("We could not reach the server. Please try again or email us directly.");
    } finally {
      setSending(false);
    }
  };

  return (
    <div className={cn("overflow-hidden rounded-[22px] border border-line bg-bg shadow-e3", className)}>
      <div className="border-b border-line px-6 py-4 lg:px-8">
        <p className="text-sm font-medium text-fg">Apply for a role</p>
      </div>

      <div className="p-6 lg:p-8">
        <AnimatePresence mode="wait">
          {done ? (
            <motion.div key="done" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, ease: EASE }}>
              <span className="inline-flex size-12 items-center justify-center rounded-full bg-positive/12 text-positive">
                {done === "sent" ? <Check className="size-6" /> : <Mail className="size-6" />}
              </span>
              <p className="mt-5 font-display text-xl font-semibold text-fg">
                {done === "sent" ? `Application received${a.name ? `, ${a.name.split(" ")[0]}` : ""}.` : "Finish in your email app."}
              </p>
              {done === "sent" ? (
                <>
                  <p className="mt-3 text-fg-2">
                    A person on the hiring team reads every application and replies either way, usually within three business days.
                    {sentWithFile ? " Your resume came through with it." : ""}
                  </p>
                  {!sentWithFile && (
                    <p className="mt-3 text-fg-2">
                      You did not attach a resume. Send it to{" "}
                      <a href={CONTACT.emailHref} className="font-medium text-accent underline underline-offset-[3px]">
                        {CONTACT.email}
                      </a>{" "}
                      with {role} in the subject line and we will match it to this application.
                    </p>
                  )}
                  <p className="mt-6 text-sm text-fg-3">
                    You agreed to be contacted by phone, email, or text about recruitment. Reply STOP to any text, or email us, to stop
                    at any time.
                  </p>
                </>
              ) : (
                <p className="mt-3 text-fg-2">
                  We opened your email app with your details filled in — press send and it reaches the same inbox.
                  {file ? " Attach your resume there as well: a mail link cannot carry a file across." : " Attach your resume there too."}
                </p>
              )}
            </motion.div>
          ) : (
            <motion.form
              key="form"
              onSubmit={submit}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.4, ease: EASE }}
              className="space-y-5"
              noValidate
            >
              <div>
                <label className={label} htmlFor="ja-role">
                  Role you are applying for
                </label>
                <select
                  id="ja-role"
                  className={field}
                  value={role}
                  onChange={(e) => onRoleChange(e.target.value)}
                  required
                >
                  {ROLE_OPTIONS.map((r) => (
                    <option key={r} value={r}>
                      {r}
                    </option>
                  ))}
                </select>
                <FieldError message={fieldErrors.role} />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className={label} htmlFor="ja-name">
                    Full name
                  </label>
                  <input id="ja-name" className={field} value={a.name} onChange={set("name")} required maxLength={120} autoComplete="name" />
                  <FieldError message={fieldErrors.name} />
                </div>
                <div>
                  <label className={label} htmlFor="ja-email">
                    Email
                  </label>
                  <input
                    id="ja-email"
                    type="email"
                    className={field}
                    value={a.email}
                    onChange={set("email")}
                    required
                    maxLength={254}
                    autoComplete="email"
                  />
                  <FieldError message={fieldErrors.email} />
                </div>
                <div>
                  <label className={label} htmlFor="ja-phone">
                    Mobile number
                  </label>
                  <input
                    id="ja-phone"
                    type="tel"
                    className={field}
                    value={a.phone}
                    onChange={set("phone")}
                    required
                    maxLength={40}
                    autoComplete="tel"
                    placeholder="+1 817 555 0123"
                  />
                  <FieldError message={fieldErrors.phone} />
                </div>
                <div>
                  <label className={label} htmlFor="ja-location">
                    Where you are based
                  </label>
                  <input
                    id="ja-location"
                    className={field}
                    value={a.location}
                    onChange={set("location")}
                    required
                    maxLength={120}
                    placeholder="Irving, TX"
                    autoComplete="address-level2"
                  />
                  <FieldError message={fieldErrors.location} />
                </div>
                <div>
                  <label className={label} htmlFor="ja-work">
                    Work preference
                  </label>
                  <select id="ja-work" className={field} value={a.workPreference} onChange={set("workPreference")}>
                    {WORK_PREFERENCES.map((w) => (
                      <option key={w} value={w}>
                        {w}
                      </option>
                    ))}
                  </select>
                  <FieldError message={fieldErrors.workPreference} />
                </div>
                <div>
                  <label className={label} htmlFor="ja-experience">
                    Relevant experience
                  </label>
                  <select id="ja-experience" className={field} value={a.experience} onChange={set("experience")}>
                    {EXPERIENCE_BANDS.map((x) => (
                      <option key={x} value={x}>
                        {x}
                      </option>
                    ))}
                  </select>
                  <FieldError message={fieldErrors.experience} />
                </div>
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className={label} htmlFor="ja-certs">
                    Certifications <span className="normal-case tracking-normal">(optional)</span>
                  </label>
                  <input
                    id="ja-certs"
                    className={field}
                    value={a.certifications}
                    onChange={set("certifications")}
                    maxLength={160}
                    placeholder="CPC, CPMA, RN"
                  />
                  <FieldError message={fieldErrors.certifications} />
                </div>
                <div>
                  <label className={label} htmlFor="ja-systems">
                    Systems you know <span className="normal-case tracking-normal">(optional)</span>
                  </label>
                  <input
                    id="ja-systems"
                    className={field}
                    value={a.systems}
                    onChange={set("systems")}
                    maxLength={200}
                    placeholder="Epic, Athenahealth, Availity"
                  />
                  <FieldError message={fieldErrors.systems} />
                </div>
              </div>

              <div>
                <label className={label} htmlFor="ja-link">
                  LinkedIn or portfolio <span className="normal-case tracking-normal">(optional)</span>
                </label>
                <input id="ja-link" type="url" className={field} value={a.link} onChange={set("link")} maxLength={300} placeholder="https://" />
                <FieldError message={fieldErrors.link} />
              </div>

              <div>
                <label className={label} htmlFor="ja-note">
                  Anything we should know <span className="normal-case tracking-normal">(optional)</span>
                </label>
                <textarea
                  id="ja-note"
                  className={cn(field, "min-h-[120px] resize-y")}
                  value={a.note}
                  onChange={set("note")}
                  maxLength={2000}
                  placeholder="The specialties and payers you know best, your notice period, or how you would rather be contacted."
                />
                <FieldError message={fieldErrors.note} />
              </div>

              <div>
                <span className={label}>
                  Attach your resume <span className="normal-case tracking-normal">(recommended)</span>
                </span>
                <input
                  ref={fileInput}
                  id="ja-file"
                  type="file"
                  accept={ACCEPT_ATTR}
                  className="sr-only"
                  onChange={(e) => {
                    setFieldErrors((f) => ({ ...f, file: "" }));
                    setFile(e.target.files?.[0] ?? null);
                  }}
                />
                {file ? (
                  <div className="mt-2 flex items-center gap-3 rounded-xl border border-line bg-bg-2/60 px-4 py-3">
                    <Paperclip className="size-4 shrink-0 text-accent" aria-hidden />
                    <span className="min-w-0 flex-1 truncate text-[15px] text-fg">{file.name}</span>
                    <span className="shrink-0 font-mono text-[11px] text-fg-3">{Math.max(1, Math.round(file.size / 1024))} KB</span>
                    <button
                      type="button"
                      onClick={clearFile}
                      className="shrink-0 rounded-full p-1 text-fg-3 transition-colors hover:bg-fg/8 hover:text-fg"
                      aria-label={`Remove ${file.name}`}
                    >
                      <X className="size-4" />
                    </button>
                  </div>
                ) : (
                  <label
                    htmlFor="ja-file"
                    className="mt-2 flex cursor-pointer items-center gap-3 rounded-xl border border-dashed border-line bg-bg px-4 py-3 text-[15px] text-fg-3 transition-colors hover:border-accent hover:text-fg"
                  >
                    <Paperclip className="size-4 shrink-0" aria-hidden />
                    <span>Choose a file</span>
                  </label>
                )}
                <p className="mt-1.5 text-[13px] text-fg-3">
                  {ALLOWED_LABEL}, up to {Math.round(MAX_FILE_BYTES / (1024 * 1024))} MB. You can email it separately instead.
                </p>
                <FieldError message={fieldErrors.file} />
              </div>

              {/* The one field a submission must not be able to arrive without. */}
              <div className="rounded-xl border border-line bg-bg-2/50 p-4">
                <label htmlFor="ja-consent" className="flex cursor-pointer gap-3 text-[15px] leading-relaxed text-fg-2">
                  <input
                    id="ja-consent"
                    type="checkbox"
                    checked={consent}
                    onChange={(e) => {
                      setConsent(e.target.checked);
                      if (e.target.checked) setFieldErrors((f) => ({ ...f, consent: "" }));
                    }}
                    required
                    aria-describedby="ja-consent-note"
                    className="mt-0.5 size-5 shrink-0 cursor-pointer rounded-sm border-line accent-accent"
                  />
                  <span>
                    {CONSENT_PREFIX}
                    <a href={disclaimerHref} className="font-medium text-fg underline decoration-line underline-offset-[3px] hover:text-accent">
                      {CONSENT_LINK_TEXT}
                    </a>
                    {CONSENT_SUFFIX}
                  </span>
                </label>
                <p id="ja-consent-note" className="mt-3 pl-8 text-[13px] text-fg-3">
                  Message frequency varies and message and data rates may apply. Reply STOP to any text to opt out. Agreeing to texts is
                  not a condition of employment or of being considered.
                </p>
                <FieldError message={fieldErrors.consent} />
              </div>

              {/* Honeypot: hidden from people, irresistible to bots. */}
              <div className="absolute left-[-9999px]" aria-hidden>
                <label htmlFor="ja-website">Website</label>
                <input id="ja-website" tabIndex={-1} autoComplete="off" value={website} onChange={(e) => setWebsite(e.target.value)} />
              </div>

              {error && (
                <p role="alert" className="rounded-xl border border-negative/30 bg-negative/8 px-4 py-3 text-sm text-fg">
                  {error}{" "}
                  <a href={mailtoFor(a, role)} className="font-medium underline decoration-line underline-offset-[3px] hover:text-accent">
                    Email us instead
                  </a>
                  .
                </p>
              )}

              <div className="pt-1">
                <MagneticButton type="submit" size="lg" fullWidth arrow magnetic={false} disabled={sending}>
                  {sending ? "Sending…" : "Submit application"}
                </MagneticButton>
                <p className="mt-3 flex items-center justify-center gap-1.5 text-center text-xs text-fg-3">
                  <Lock className="size-3" aria-hidden /> Never send patient information, a Social Security number, or bank details in an
                  application.
                </p>
              </div>
            </motion.form>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
