/* ------------------------------------------------------------------ */
/*  Open positions.                                                    */
/*                                                                      */
/*  The one source of truth for /careers: the listing, the filters,     */
/*  the role dropdown in the application form, and the JobPosting      */
/*  structured data all read from this array, so a role cannot be      */
/*  posted in one place and missing from another.                      */
/*                                                                      */
/*  Dates are written literally rather than generated. A posting date  */
/*  computed at render time would differ between the server HTML and   */
/*  the client, and would quietly rewrite itself on every deploy.      */
/*                                                                      */
/*  Close a role by deleting its entry or setting `filled: true` — a   */
/*  stale posting is worse than no posting, and search engines demote  */
/*  JobPosting markup for positions that are no longer open.           */
/* ------------------------------------------------------------------ */

import { CONTACT } from "./site";

/** Where the work happens. Drives the filter chips and the JSON-LD location. */
export type Workplace = "remote" | "onsite" | "hybrid";

export type EmploymentType = "Full-time" | "Part-time" | "Contract";

export type Job = {
  slug: string;
  title: string;
  department: string;
  workplace: Workplace;
  employmentType: EmploymentType;
  /** Working hours, written in the time zone the team actually works in. */
  shift: string;
  /** ISO date, no time component. Rendered, and used as `datePosted`. */
  posted: string;
  /** Seats open on this requisition, not requisition count. */
  openings: number;
  /** One or two sentences. Also the lead of the JobPosting description. */
  summary: string;
  responsibilities: readonly string[];
  requirements: readonly string[];
  /** Shown as "Nice to have". Never a hard filter. */
  preferred?: readonly string[];
  /** Set when a req is closed but the page should still acknowledge it. */
  filled?: boolean;
};

/** The one on-site address, built from the shared contact record. */
export const OFFICE = `${CONTACT.street}, ${CONTACT.locality}, ${CONTACT.region} ${CONTACT.postalCode}`;

export const WORKPLACE_LABEL: Record<Workplace, string> = {
  remote: "Remote — United States",
  onsite: `On-site — ${OFFICE}`,
  hybrid: `Hybrid — ${OFFICE}`,
};

/** Short form for chips and card badges, where the full address does not fit. */
export const WORKPLACE_SHORT: Record<Workplace, string> = {
  remote: "Remote (US)",
  onsite: `On-site · ${CONTACT.locality}, ${CONTACT.region}`,
  hybrid: `Hybrid · ${CONTACT.locality}, ${CONTACT.region}`,
};

export const JOBS: Job[] = [
  {
    slug: "ar-specialist-insurance-follow-up",
    title: "A/R Specialist — Insurance Follow-Up",
    department: "Accounts Receivable",
    workplace: "remote",
    employmentType: "Full-time",
    shift: "Monday–Friday, 8:00 AM–5:00 PM CT",
    posted: "2026-11-25",
    openings: 4,
    summary:
      "Work aging insurance balances by payer strategy rather than oldest-first, with timely-filing risk in front of you instead of buried in a spreadsheet.",
    responsibilities: [
      "Work assigned A/R queues prioritized by recoverable value, likelihood of payment, and timely-filing deadline",
      "Call and portal-check payers on unpaid and underpaid claims, documenting every touch in the practice management system",
      "Identify the root cause of non-payment and route preventable patterns into the denial prevention loop",
      "Escalate contract underpayments with the remittance evidence attached",
    ],
    requirements: [
      "2+ years of insurance A/R follow-up in a US medical billing environment",
      "Working knowledge of commercial, Medicare, and Medicaid follow-up rules and timely-filing limits",
      "Comfortable reading an EOB or ERA and explaining what it says in plain language",
      "Reliable private workspace and wired internet; authorized to work in the United States",
    ],
    preferred: [
      "Experience in one or more of Athenahealth, eClinicalWorks, AdvancedMD, Tebra, or Epic",
      "Specialty depth in orthopedics, cardiology, or behavioral health",
    ],
  },
  {
    slug: "senior-ar-analyst",
    title: "Senior A/R Analyst",
    department: "Accounts Receivable",
    workplace: "onsite",
    employmentType: "Full-time",
    shift: "Monday–Friday, 8:30 AM–5:30 PM CT",
    posted: "2026-12-02",
    openings: 1,
    summary:
      "Own the A/R strategy for a book of practices: decide what gets worked first, prove the decision with data, and coach the specialists working the queues.",
    responsibilities: [
      "Build and tune A/R work strategy by payer, specialty, and balance band",
      "Review aging trends weekly and present recovery plans to account managers and clients",
      "Audit a sample of specialist touches each week for quality and documentation",
      "Partner with engineering on the queue scoring the team relies on",
    ],
    requirements: [
      "5+ years in medical A/R, including a year leading or coaching a queue team",
      "Fluent in net collection rate, days in A/R, and aging bucket analysis",
      "Advanced spreadsheet skills, including pivot tables and payer-level reporting",
      "Able to work on-site in Irving, TX five days a week",
    ],
  },
  {
    slug: "virtual-assistant-rcm-support",
    title: "Virtual Assistant — RCM Support (VA)",
    department: "Virtual Assistance",
    workplace: "remote",
    employmentType: "Full-time",
    shift: "Monday–Friday, 8:00 AM–5:00 PM CT",
    posted: "2026-11-28",
    openings: 6,
    summary:
      "The support layer that keeps a billing team moving: portal work, document chasing, worklist hygiene, and the follow-ups that otherwise slip.",
    responsibilities: [
      "Pull remittances, correspondence, and payer letters from portals and file them against the right claim",
      "Maintain worklists, task queues, and daily trackers so nothing ages out unnoticed",
      "Request missing documentation from practices and follow up until it arrives",
      "Prepare claim packets and appeal attachments for specialist review",
    ],
    requirements: [
      "1+ year supporting a US medical billing, coding, or A/R team",
      "Confident written English and a clear phone presence",
      "Accurate data entry under volume; comfortable switching between payer portals",
      "Quiet private workspace, wired internet, and a setup that keeps records confidential",
    ],
    preferred: ["Familiarity with Availity, NaviNet, or payer-specific provider portals"],
  },
  {
    slug: "virtual-assistant-scheduling-front-desk",
    title: "Virtual Assistant — Scheduling & Front Desk (VA)",
    department: "Virtual Assistance",
    workplace: "remote",
    employmentType: "Full-time",
    shift: "Monday–Friday, 7:30 AM–4:30 PM CT",
    posted: "2026-12-08",
    openings: 3,
    summary:
      "Front-desk work done remotely, where most denial prevention actually happens: the right demographics and the right coverage, confirmed before the visit.",
    responsibilities: [
      "Schedule, confirm, and reschedule appointments across practice calendars",
      "Verify demographics and insurance at booking, not at check-in",
      "Flag coverage problems to the eligibility team before the date of service",
      "Handle inbound patient calls with the courtesy a practice would show in its own lobby",
    ],
    requirements: [
      "1+ year in medical scheduling, front desk, or patient access",
      "Clear, warm phone manner and accurate documentation habits",
      "Able to follow a script without sounding like one",
      "Authorized to work in the United States, with a private workspace",
    ],
    preferred: ["Bilingual English and Spanish"],
  },
  {
    slug: "case-manager-patient-accounts",
    title: "Case Manager — Patient Accounts",
    department: "Case Management",
    workplace: "onsite",
    employmentType: "Full-time",
    shift: "Monday–Friday, 9:00 AM–6:00 PM CT",
    posted: "2026-11-26",
    openings: 2,
    summary:
      "Own complicated patient accounts end to end — coordination of benefits, secondary billing, financial-assistance paperwork — until the balance is resolved or correctly written off.",
    responsibilities: [
      "Carry a caseload of complex balances: COB disputes, motor-vehicle and workers compensation claims, estate and bankruptcy accounts",
      "Coordinate between patient, practice, and payer so the same question is not asked three times",
      "Document every decision and keep the account readable by whoever picks it up next",
      "Set up and monitor payment plans and financial-assistance applications",
    ],
    requirements: [
      "3+ years in patient accounts, patient financial services, or hospital case management",
      "Comfortable explaining a balance to a worried patient without jargon",
      "Working knowledge of coordination of benefits, secondary billing, and self-pay workflows",
      "Able to work on-site in Irving, TX",
    ],
  },
  {
    slug: "case-manager-prior-auth-appeals",
    title: "Case Manager — Prior Authorization & Clinical Appeals",
    department: "Case Management",
    workplace: "remote",
    employmentType: "Full-time",
    shift: "Monday–Friday, 8:00 AM–5:00 PM CT",
    posted: "2026-12-04",
    openings: 2,
    summary:
      "The clinical voice in the appeal. Read the chart, find what medical necessity actually requires, and write the argument that overturns the denial.",
    responsibilities: [
      "Review clinical documentation against payer medical-policy criteria",
      "Assemble and submit prior authorizations, peer-to-peer requests, and clinical appeals",
      "Track authorization expirations and units so a case never lapses mid-treatment",
      "Feed recurring medical-necessity gaps back to providers as documentation guidance",
    ],
    requirements: [
      "3+ years in utilization review, prior authorization, or clinical appeals",
      "Able to read a clinical note and cite the payer policy language that supports it",
      "Strong written argument skills — an appeal is a piece of writing",
      "Authorized to work in the United States",
    ],
    preferred: ["RN, LPN, or LVN license", "Experience applying InterQual or MCG criteria"],
  },
  {
    slug: "certified-medical-coder-multispecialty",
    title: "Certified Medical Coder — Multi-Specialty",
    department: "Coding",
    workplace: "remote",
    employmentType: "Full-time",
    shift: "Flexible weekdays, core hours 10:00 AM–3:00 PM CT",
    posted: "2026-11-25",
    openings: 5,
    summary:
      "Code to a specialty, not to a generic queue, and send documentation feedback upstream so the same gap stops repeating.",
    responsibilities: [
      "Assign and validate CPT, ICD-10-CM, and HCPCS codes with correct modifiers",
      "Review provider documentation and query when the note does not support the level billed",
      "Clear coding-related edits and rejections before claims leave the building",
      "Write short, specific documentation feedback providers can act on",
    ],
    requirements: [
      "Active CPC, CCS, COC, or equivalent certification",
      "2+ years of production coding in a US practice or billing company",
      "Current on annual CPT and ICD-10-CM changes",
      "Authorized to work in the United States",
    ],
    preferred: [
      "Depth in surgical, cardiology, orthopedic, or behavioral health coding",
      "E/M auditing experience",
    ],
  },
  {
    slug: "medical-coding-auditor",
    title: "Medical Coding Auditor (CPMA)",
    department: "Coding",
    workplace: "remote",
    employmentType: "Full-time",
    shift: "Monday–Friday, flexible within CT business hours",
    posted: "2026-12-09",
    openings: 1,
    summary:
      "Audit our own coders and our clients' providers to the same standard, and turn the findings into education rather than a scorecard.",
    responsibilities: [
      "Run prospective and retrospective audits with a documented sampling methodology",
      "Quantify over- and under-coding exposure and write it up for a non-coder audience",
      "Deliver provider education sessions built from real, de-identified findings",
      "Maintain the internal audit calendar and quality baseline",
    ],
    requirements: [
      "CPMA plus CPC, CCS, or equivalent",
      "4+ years coding, including a year of formal auditing",
      "Able to defend an audit finding with the guideline citation behind it",
      "Authorized to work in the United States",
    ],
  },
  {
    slug: "medical-biller-charge-entry",
    title: "Medical Biller — Charge Entry & Claim Submission",
    department: "Billing",
    workplace: "onsite",
    employmentType: "Full-time",
    shift: "Monday–Friday, 8:00 AM–5:00 PM CT",
    posted: "2026-11-30",
    openings: 3,
    summary:
      "The daily discipline the whole cycle depends on: charges in, claims scrubbed, batches out, rejections cleared the same day they arrive.",
    responsibilities: [
      "Enter and validate charges against the encounter and fee schedule",
      "Scrub claims, clear clearinghouse edits, and submit daily batches",
      "Work front-end rejections to resolution within one business day",
      "Reconcile submitted-versus-accepted counts so nothing silently fails to transmit",
    ],
    requirements: [
      "1+ year of charge entry and claim submission in a US practice",
      "Accuracy under daily deadlines, and comfort with clearinghouse edit language",
      "Able to work on-site in Irving, TX",
    ],
    preferred: ["Clearinghouse experience with Availity, Waystar, or Office Ally"],
  },
  {
    slug: "denial-appeals-specialist",
    title: "Denial & Appeals Specialist",
    department: "Denials & Appeals",
    workplace: "remote",
    employmentType: "Full-time",
    shift: "Monday–Friday, 8:00 AM–5:00 PM CT",
    posted: "2026-12-01",
    openings: 4,
    summary:
      "Categorize denials by root cause, appeal the ones worth appealing first, and close the loop so the same denial does not arrive again next month.",
    responsibilities: [
      "Read remittance advice and assign a root cause, not just a CARC",
      "Prioritize appeals by recoverable value and the odds of overturn",
      "Draft and submit appeals with the documentation that answers the actual reason for denial",
      "Report recurring causes to the front-end prevention loop with the fix named",
    ],
    requirements: [
      "2+ years working denials and appeals in a US billing environment",
      "Fluent in CARC and RARC interpretation and payer appeal timelines",
      "Clear, direct writing — an appeal letter is read by a human in a hurry",
      "Authorized to work in the United States",
    ],
    preferred: ["Experience with the CO-97, CO-16, CO-45, and CO-29 denial families"],
  },
  {
    slug: "payment-posting-specialist",
    title: "Payment Posting Specialist",
    department: "Billing",
    workplace: "onsite",
    employmentType: "Full-time",
    shift: "Monday–Friday, 8:00 AM–5:00 PM CT",
    posted: "2026-12-07",
    openings: 2,
    summary:
      "Post with enough precision that the A/R team can trust the data, and flag the underpayments the posting screen is the first place to see.",
    responsibilities: [
      "Post ERAs, EOBs, and patient payments with correct adjustment and denial coding",
      "Balance daily deposits to posted amounts and resolve variances before close",
      "Flag contract underpayments and unexpected adjustments for review",
      "Keep the unapplied-cash and credit-balance reports clean",
    ],
    requirements: [
      "1+ year of medical payment posting",
      "Strong reconciliation instincts and attention to adjustment codes",
      "Able to work on-site in Irving, TX",
    ],
  },
  {
    slug: "credentialing-specialist",
    title: "Credentialing Specialist — Payer Enrollment",
    department: "Credentialing",
    workplace: "remote",
    employmentType: "Full-time",
    shift: "Monday–Friday, 8:30 AM–5:30 PM CT",
    posted: "2026-11-27",
    openings: 2,
    summary:
      "Get providers enrolled and keep them enrolled, so nobody sees patients for three months before a payer will pay for it.",
    responsibilities: [
      "Prepare and submit initial enrollments, revalidations, and re-credentialing packets",
      "Maintain CAQH profiles, PECOS records, and expirable documents on a calendar",
      "Track application status with payers and escalate stalls in writing",
      "Keep the credentialing roster accurate enough to bill from",
    ],
    requirements: [
      "2+ years of provider credentialing and payer enrollment",
      "Hands-on with CAQH, PECOS, and commercial payer enrollment portals",
      "Organized follow-up habits — this role is won on persistence",
      "Authorized to work in the United States",
    ],
  },
  {
    slug: "eligibility-benefits-verification-specialist",
    title: "Eligibility & Benefits Verification Specialist (VA)",
    department: "Virtual Assistance",
    workplace: "remote",
    employmentType: "Full-time",
    shift: "Monday–Friday, 7:00 AM–4:00 PM CT",
    posted: "2026-12-05",
    openings: 4,
    summary:
      "Catch the coverage problem two days before the visit instead of six weeks after it, which is the cheapest denial prevention there is.",
    responsibilities: [
      "Verify active coverage, benefits, deductibles, and plan-specific limitations ahead of each visit",
      "Confirm whether a service needs prior authorization, and hand it off if it does",
      "Record patient financial responsibility so the front desk can collect accurately",
      "Resolve coverage mismatches with the payer before the date of service",
    ],
    requirements: [
      "1+ year of eligibility and benefits verification for a US practice",
      "Comfortable on payer IVR systems and portals; patient with hold music",
      "Precise documentation of what the payer actually said, reference numbers included",
      "Authorized to work in the United States, with a private workspace",
    ],
  },
  {
    slug: "patient-billing-support-representative",
    title: "Patient Billing Support Representative (Bilingual)",
    department: "Patient Support",
    workplace: "hybrid",
    employmentType: "Full-time",
    shift: "Monday–Friday, 9:00 AM–6:00 PM CT, three days on-site",
    posted: "2026-12-03",
    openings: 3,
    summary:
      "Answer the hardest question in healthcare billing — why do I owe this? — in the caller's own language, accurately and without defensiveness.",
    responsibilities: [
      "Handle inbound patient billing calls in English and Spanish",
      "Explain charges, adjustments, and remaining balances from the account record",
      "Set up payment plans, and route genuine billing errors for correction",
      "Protect patient information on every call and document the interaction",
    ],
    requirements: [
      "1+ year in patient billing, collections, or healthcare customer service",
      "Fluent spoken and written English and Spanish",
      "Patience and clarity under pressure; no scripted deflection",
      "Able to work on-site in Irving, TX three days a week",
    ],
  },
  {
    slug: "prior-authorization-specialist",
    title: "Prior Authorization Specialist",
    department: "Case Management",
    workplace: "remote",
    employmentType: "Full-time",
    shift: "Monday–Friday, 8:00 AM–5:00 PM CT",
    posted: "2026-12-10",
    openings: 3,
    summary:
      "Submit authorizations that get approved the first time, and keep the units, dates, and CPT codes on the auth matching the claim that follows it.",
    responsibilities: [
      "Determine authorization requirements by payer, plan, and procedure",
      "Submit requests with the clinical documentation the policy actually asks for",
      "Track pending requests daily and escalate before the date of service",
      "Reconcile approved codes, units, and date spans against scheduled services",
    ],
    requirements: [
      "2+ years of prior authorization experience in a US practice or payer setting",
      "Able to read payer medical policy and act on it without hand-holding",
      "Disciplined daily follow-up tracking",
      "Authorized to work in the United States",
    ],
    preferred: ["Imaging, surgical, infusion, or behavioral health authorization experience"],
  },
  {
    slug: "rcm-team-lead",
    title: "RCM Team Lead / Supervisor",
    department: "Operations",
    workplace: "onsite",
    employmentType: "Full-time",
    shift: "Monday–Friday, 8:00 AM–5:00 PM CT",
    posted: "2026-12-06",
    openings: 1,
    summary:
      "Run a pod of billers, coders, and A/R specialists: daily standups, quality review, and the escalations that need a decision rather than a queue.",
    responsibilities: [
      "Lead a cross-functional pod of 8–12 specialists across billing, coding, and A/R",
      "Own daily production and quality targets, and explain misses honestly",
      "Review a sample of work weekly and coach from specifics",
      "Carry client escalations to resolution alongside the account manager",
    ],
    requirements: [
      "5+ years in revenue cycle operations, including 2+ years supervising a team",
      "Fluent across billing, coding, and A/R — enough to audit each of them",
      "A direct, humane feedback style",
      "Able to work on-site in Irving, TX",
    ],
  },
  {
    slug: "account-manager-client-success",
    title: "Account Manager — Client Success (RCM)",
    department: "Client Success",
    workplace: "hybrid",
    employmentType: "Full-time",
    shift: "Monday–Friday, business hours CT, two days on-site",
    posted: "2026-11-29",
    openings: 2,
    summary:
      "Be the named person a group of practices actually calls. Run the weekly review, own the escalation, and report the numbers before you are asked for them.",
    responsibilities: [
      "Own a portfolio of practices as their single accountable contact",
      "Run weekly and monthly performance reviews against agreed KPIs",
      "Translate dashboards into decisions a practice administrator can act on",
      "Coordinate internal teams on escalations and report back without being chased",
    ],
    requirements: [
      "3+ years in RCM account management, practice management, or healthcare client success",
      "Enough revenue-cycle depth to be credible with a practice administrator",
      "Calm, specific communication in writing and on calls",
      "Able to work on-site in Irving, TX two days a week",
    ],
  },
  {
    slug: "software-engineer-full-stack",
    title: "Software Engineer — Full Stack",
    department: "Engineering",
    workplace: "remote",
    employmentType: "Full-time",
    shift: "Flexible weekdays, with overlap into CT business hours",
    posted: "2026-12-02",
    openings: 2,
    summary:
      "Build the dashboards, queue scoring, and automation our specialists use all day. Your users sit two messages away and will tell you exactly what is broken.",
    responsibilities: [
      "Build and maintain internal tools in TypeScript, React, and Next.js",
      "Design data models and APIs over claim, remittance, and denial data",
      "Ship automation that removes repetitive specialist work, with the specialist in the loop",
      "Treat data protection, auditability, and access control as part of the feature, not a follow-up",
    ],
    requirements: [
      "3+ years of professional full-stack work with TypeScript and React",
      "Comfortable with SQL and designing schemas you will have to live with",
      "Able to work directly with non-engineers and ship from their feedback",
      "Authorized to work in the United States",
    ],
    preferred: ["Healthcare, HIPAA, or EDI (837/835) exposure", "Next.js App Router and Vercel"],
  },
];

/** Only roles that are actually open. Everything user-facing reads this. */
export const OPEN_JOBS = JOBS.filter((j) => !j.filled);

/** Seats, not requisitions — six A/R openings is a different message than one. */
export const TOTAL_OPENINGS = OPEN_JOBS.reduce((n, j) => n + j.openings, 0);

export const REMOTE_COUNT = OPEN_JOBS.filter((j) => j.workplace === "remote").length;
export const ONSITE_COUNT = OPEN_JOBS.filter((j) => j.workplace !== "remote").length;

/** Departments in the order they first appear, for the filter row. */
export const DEPARTMENTS = [...new Set(OPEN_JOBS.map((j) => j.department))];

/** Newest first. Two roles posted the same day keep their array order. */
export const jobsByDate = (jobs: readonly Job[] = OPEN_JOBS) =>
  [...jobs].sort((a, b) => (a.posted === b.posted ? 0 : a.posted < b.posted ? 1 : -1));

export const jobBySlug = (slug: string) => OPEN_JOBS.find((j) => j.slug === slug);

/** Matches the blog's date style, so one site does not format dates two ways. */
export const formatPosted = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });

/**
 * How long a posting stays live. Used for `validThrough` in the structured
 * data: a JobPosting with no end date reads as indefinitely open, and search
 * engines demote listings that turn out to be stale.
 */
export const POSTING_WINDOW_DAYS = 60;

export const validThrough = (iso: string) => {
  const d = new Date(`${iso}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + POSTING_WINDOW_DAYS);
  return d.toISOString().slice(0, 10);
};

/* ------------------------------------------------------------------ */
/*  Application form                                                   */
/*                                                                      */
/*  These lists are imported by the form *and* by the API route that    */
/*  validates it, so a dropdown can never offer a value the server      */
/*  rejects.                                                            */
/* ------------------------------------------------------------------ */

export const GENERAL_APPLICATION = "General application — role not listed";

/** Every open title, plus the catch-all. The order the dropdown shows. */
export const ROLE_OPTIONS: string[] = [...OPEN_JOBS.map((j) => j.title), GENERAL_APPLICATION];

export const WORK_PREFERENCES = [
  "Remote",
  `On-site — ${CONTACT.locality}, ${CONTACT.region}`,
  "Hybrid",
  "Either is fine",
] as const;

export const EXPERIENCE_BANDS = ["Less than 1 year", "1–2 years", "3–5 years", "6–9 years", "10+ years"] as const;

/* ------------------------------------------------------------------ */
/*  Recruitment contact consent                                        */
/*                                                                      */
/*  Split into three pieces so the checkbox can render "Job            */
/*  Application Disclaimer" as a link to the disclaimer on the page,    */
/*  while CONSENT_TEXT stays the single flat string recorded with the   */
/*  application. One source: the sentence a candidate agreed to and     */
/*  the sentence stored in the record cannot drift apart.               */
/* ------------------------------------------------------------------ */

export const CONSENT_PREFIX = "I agree to the ";
export const CONSENT_LINK_TEXT = "Job Application Disclaimer";
export const CONSENT_SUFFIX =
  " and authorize mindlox.ai to contact me regarding recruitment, interviews, and employment opportunities by phone, email, or text message.";

export const CONSENT_TEXT = `${CONSENT_PREFIX}${CONSENT_LINK_TEXT}${CONSENT_SUFFIX}`;

/**
 * Bumped whenever the disclaimer or the consent sentence changes, and stored
 * with every application. Without it, a record saying "consented" cannot tell
 * you *what* was consented to.
 */
export const CONSENT_VERSION = "2026-12-10";

/**
 * The Job Application Disclaimer itself, rendered at /careers#disclaimer and
 * linked from the consent checkbox.
 *
 * Written in plain language rather than copied boilerplate. It needs a review
 * by employment counsel before it is relied on, and the SMS opt-out below is
 * only true once the system that sends those texts actually honors STOP.
 */
export const DISCLAIMER: { title: string; body: string }[] = [
  {
    title: "Equal employment opportunity",
    body: "Mindlox AI is an equal opportunity employer. We make hiring and employment decisions without regard to race, color, religion, sex, pregnancy, sexual orientation, gender identity or expression, national origin, ancestry, age, physical or mental disability, medical condition, genetic information, marital status, military or veteran status, or any other characteristic protected by federal, state, or local law.",
  },
  {
    title: "Accuracy of what you tell us",
    body: "By submitting an application you confirm that the information in it, and in your resume, is true and complete to the best of your knowledge. A material misrepresentation or omission may be grounds for declining the application, or for ending employment if it is discovered later.",
  },
  {
    title: "How we will contact you",
    body: "When you check the consent box you authorize Mindlox AI (mindlox.ai) and the people recruiting for these roles to contact you about recruitment, interviews, and employment opportunities by phone call, email, and text message, including at the mobile number you give us. Message frequency varies and message and data rates may apply. Reply STOP to any text to stop receiving them, or HELP for help. You can withdraw consent at any time by replying STOP or emailing us. Agreeing to text messages is not a condition of employment or of being considered for a role — tell us in the notes if you would rather we only call or email.",
  },
  {
    title: "What we collect, and what not to send",
    body: "We use the details in your application only to evaluate you for employment, to contact you about roles, and to meet our recordkeeping obligations. Handling is described in our Privacy Policy. Please do not include a Social Security number, date of birth, bank details, government ID images, or any patient information in an application — we will ask for what we need, through a secure channel, only if an offer stage is reached.",
  },
  {
    title: "Conditional steps before an offer is final",
    body: "An offer may be conditional on verification of your identity and eligibility to work in the United States, reference checks, verification of education and credentials, and — where permitted by law and with your separate written authorization — a background check. We tell you before any such check is run.",
  },
  {
    title: "No contract of employment",
    body: "This application and any job posting on this site are not an offer or a contract of employment. If you are hired, employment with Mindlox AI is at will: either you or the company may end it at any time, with or without cause or notice, subject to applicable law.",
  },
  {
    title: "Accommodation during hiring",
    body: `If you need a reasonable accommodation to complete an application or take part in the hiring process, tell us at ${CONTACT.email} or ${CONTACT.phone} and we will arrange it. Asking for one has no bearing on how your application is assessed.`,
  },
  {
    title: "We never ask applicants for money",
    body: "Mindlox AI does not charge application, training, or equipment fees, and will never ask you for a payment, a deposit, a gift card, or your banking credentials at any point in hiring. Our recruiters write from an @mindlox.ai address. If someone asks you for money in our name, it is not us — please report it to us.",
  },
];
