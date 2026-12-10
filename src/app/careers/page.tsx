import { Frame } from "@/components/layout/Frame";
import { PageHero, TrustStrip, FinalCTA } from "@/components/sections";
import { CAREER_ROLES } from "@/components/sections/CareersApply";
import { CareersDisclaimer } from "@/components/sections/CareersDisclaimer";
import { JobBoard } from "@/components/sections/JobOpenings";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Card } from "@/components/ui/Card";
import { RevealGroup, RevealItem } from "@/components/ui/Reveal";
import { JsonLd, breadcrumbLd, jobPostingLd } from "@/components/seo/JsonLd";
import { pageMetadata, withSuffix } from "@/lib/seo";
import { SITE_URL } from "@/data/site";
import { OPEN_JOBS, ONSITE_COUNT, REMOTE_COUNT, TOTAL_OPENINGS, WORKPLACE_LABEL, validThrough } from "@/data/jobs";

export const metadata = pageMetadata({
  title: withSuffix(`${OPEN_JOBS.length} Open Medical Billing & RCM Jobs — Remote and Irving, TX`),
  description: `${OPEN_JOBS.length} open roles at Mindlox AI: A/R specialists, certified coders, billers, denial and appeals specialists, virtual assistants, case managers, credentialing and engineering. ${REMOTE_COUNT} remote across the US and ${ONSITE_COUNT} at our Irving, Texas office.`,
  path: "/careers",
});

const WHY = [
  { title: "Fix the cycle, not just work it", detail: "Every denial you resolve feeds a prevention loop. The job is to make the same problem not happen next week." },
  { title: "Specialty depth", detail: "You are aligned to specialties, not a generic queue, so your expertise compounds instead of resetting every shift." },
  { title: "Tools that respect your time", detail: "Automation handles the repetitive work. Specialists handle the exceptions, with the information to decide quickly." },
  { title: "Named accountability", detail: "Practices know who you are. You see your results in the same dashboards they do." },
  { title: "Remote-friendly", detail: "Most billing, coding, and A/R roles can be done remotely within the United States, with a defined cadence for team time." },
  { title: "Room to grow", detail: "Coders become auditors, billers become A/R leads, specialists become account managers. We promote from the work." },
];

/**
 * One JobPosting object per open role.
 *
 * The description is the posting as rendered — summary, responsibilities,
 * requirements, hours, location — because Google's guidelines ask for the
 * full description, and markup richer than the page is what gets a listing
 * dropped. Every panel on this page is in the server HTML, so the two match.
 */
const postings = OPEN_JOBS.map((job) =>
  jobPostingLd({
    title: job.title,
    description: [
      job.summary,
      "",
      "What you will do:",
      ...job.responsibilities.map((r) => `- ${r}`),
      "",
      "What we are looking for:",
      ...job.requirements.map((r) => `- ${r}`),
      ...(job.preferred ? ["", "Nice to have:", ...job.preferred.map((p) => `- ${p}`)] : []),
      "",
      `Location: ${WORKPLACE_LABEL[job.workplace]}`,
      `Hours: ${job.shift}`,
      `Team: ${job.department}`,
    ].join("\n"),
    datePosted: job.posted,
    validThrough: validThrough(job.posted),
    employmentType: job.employmentType,
    remote: job.workplace === "remote",
    openings: job.openings,
    department: job.department,
    url: `${SITE_URL}/careers#${job.slug}`,
    identifier: job.slug,
  }),
);

export default function CareersPage() {
  return (
    <Frame theme="theme-ultimate" ctaLabel="Apply now" ctaHref="/careers#apply">
      <JsonLd
        data={[
          breadcrumbLd([{ name: "Home", url: SITE_URL }, { name: "Careers", url: `${SITE_URL}/careers` }]),
          ...postings,
        ]}
      />

      <PageHero
        crumbs={[{ label: "Careers" }]}
        eyebrow={`Careers · ${TOTAL_OPENINGS} openings`}
        title="Work on the revenue cycle the way it should work."
        highlight="the way it should work."
        description={`${OPEN_JOBS.length} roles are open right now — coders, billers, A/R and denial specialists, virtual assistants, case managers, credentialing specialists, account managers, and engineers. ${REMOTE_COUNT} are remote anywhere in the US; ${ONSITE_COUNT} are based at our Irving, Texas office.`}
        primary={{ label: "See open roles", href: "#openings", hoverLabel: `${OPEN_JOBS.length} Roles Open` }}
        secondary={{ label: "Apply now", href: "#apply" }}
      />

      <TrustStrip />

      <JobBoard />

      <Section id="why" tone="muted">
        <SectionHeading eyebrow="Why Mindlox AI" title="Six reasons people stay." highlight="people stay." />
        <RevealGroup className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3" staggerChildren={0.06}>
          {WHY.map((w, i) => (
            <RevealItem key={w.title}>
              <Card className="h-full" padding="md">
                <span className="font-mono text-[11px] text-accent">0{i + 1}</span>
                <h3 className="mt-5 font-display text-lg font-semibold text-fg">{w.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-fg-2">{w.detail}</p>
              </Card>
            </RevealItem>
          ))}
        </RevealGroup>
      </Section>

      <Section id="roles">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:items-start">
          <SectionHeading
            eyebrow="Roles we hire for"
            size="md"
            title="Seven kinds of work. One accountable team."
            description="These are the role families that make up every Mindlox AI team, posted or not. If your experience fits one of them and nothing above matches, send a general application — we keep it on file for the next opening."
          />
          <RevealGroup className="grid gap-3" staggerChildren={0.05}>
            {CAREER_ROLES.map((r) => (
              <RevealItem key={r.title} className="rounded-2xl border border-line bg-bg-2/60 p-5">
                <p className="font-display text-lg font-semibold text-fg">{r.title}</p>
                <p className="mt-1 text-sm text-fg-2">{r.detail}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </div>
      </Section>

      <CareersDisclaimer />

      <FinalCTA
        title="Not looking for a job? Let's talk about your revenue instead."
        highlight="your revenue instead."
        description="A free revenue audit shows a practice where it is leaving money on the table. Findings are yours to keep."
      />
    </Frame>
  );
}
