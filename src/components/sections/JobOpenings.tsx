"use client";

import { motion } from "framer-motion";
import { ArrowRight, CalendarDays, Clock, MapPin, Plus, Users } from "lucide-react";
import { useState } from "react";
import {
  DEPARTMENTS,
  GENERAL_APPLICATION,
  ONSITE_COUNT,
  OPEN_JOBS,
  REMOTE_COUNT,
  TOTAL_OPENINGS,
  WORKPLACE_LABEL,
  WORKPLACE_SHORT,
  formatPosted,
  jobsByDate,
  type Job,
  type Workplace,
} from "@/data/jobs";
import { EASE } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Tag } from "@/components/ui/Tag";
import { JobApplicationForm } from "./JobApplicationForm";

type PlaceFilter = Workplace | "all";

const PLACE_FILTERS: { key: PlaceFilter; label: string; count: number }[] = [
  { key: "all", label: "All locations", count: OPEN_JOBS.length },
  { key: "remote", label: "Remote", count: REMOTE_COUNT },
  { key: "onsite", label: "On-site", count: OPEN_JOBS.filter((j) => j.workplace === "onsite").length },
  { key: "hybrid", label: "Hybrid", count: OPEN_JOBS.filter((j) => j.workplace === "hybrid").length },
];

const chip = (on: boolean) =>
  cn(
    "inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-all duration-300 ease-out-expo",
    on ? "border-accent bg-accent-soft text-accent" : "border-line bg-bg text-fg-2 hover:border-line-strong hover:text-fg",
  );

/**
 * The openings board and the application form, in one client component
 * because they share one piece of state: which role is selected. A card's
 * Apply button sets the form's dropdown, which is the whole reason an
 * applicant does not have to find their role in a list of eighteen twice.
 *
 * Every posting is in the server HTML. Panels collapse to height 0 rather
 * than mounting on click, and the filters start at "all" — so a crawler that
 * never clicks still reads every description, and the JobPosting structured
 * data on the page describes text that is genuinely rendered.
 *
 * Each card carries its slug as an id, so /careers#senior-ar-analyst scrolls
 * to that posting. It lands collapsed: the header already shows the title,
 * location, hours, seat count and posting date, and a URL fragment is not
 * visible to the server, so opening it would cost every visitor a state write
 * after hydration to save a few of them one click.
 */
export function JobBoard() {
  const [place, setPlace] = useState<PlaceFilter>("all");
  const [dept, setDept] = useState<string>("all");
  const [open, setOpen] = useState<string | null>(null);
  const [role, setRole] = useState<string>(GENERAL_APPLICATION);

  const jobs = jobsByDate().filter(
    (j) => (place === "all" || j.workplace === place) && (dept === "all" || j.department === dept),
  );

  const applyTo = (job: Job) => {
    setRole(job.title);
    setOpen(job.slug);
  };

  return (
    <>
      <Section id="openings">
        <SectionHeading
          eyebrow="Open positions"
          title={`${OPEN_JOBS.length} roles open right now.`}
          highlight="open right now."
          description={`${TOTAL_OPENINGS} seats across ${DEPARTMENTS.length} teams — ${REMOTE_COUNT} remote and ${ONSITE_COUNT} based at our Irving, Texas office. Every posting says what the work actually is, what the hours are, and when it went up.`}
        />

        <Reveal delay={0.1} className="mt-10 space-y-4">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by location">
            {PLACE_FILTERS.map((f) => (
              <button key={f.key} type="button" onClick={() => setPlace(f.key)} aria-pressed={place === f.key} className={chip(place === f.key)}>
                {f.label}
                <span className="font-mono text-[11px] opacity-70">{f.count}</span>
              </button>
            ))}
          </div>
          <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by team">
            <button type="button" onClick={() => setDept("all")} aria-pressed={dept === "all"} className={chip(dept === "all")}>
              All teams
            </button>
            {DEPARTMENTS.map((d) => (
              <button key={d} type="button" onClick={() => setDept(d)} aria-pressed={dept === d} className={chip(dept === d)}>
                {d}
                <span className="font-mono text-[11px] opacity-70">{OPEN_JOBS.filter((j) => j.department === d).length}</span>
              </button>
            ))}
          </div>
        </Reveal>

        <p aria-live="polite" className="mt-6 text-sm text-fg-3">
          Showing {jobs.length} of {OPEN_JOBS.length} roles
          {place !== "all" || dept !== "all" ? (
            <>
              {" · "}
              <button
                type="button"
                onClick={() => {
                  setPlace("all");
                  setDept("all");
                }}
                className="font-medium text-accent underline underline-offset-[3px]"
              >
                Clear filters
              </button>
            </>
          ) : null}
        </p>

        <div className="mt-6 space-y-3">
          {jobs.map((job) => (
            <JobCard
              key={job.slug}
              job={job}
              open={open === job.slug}
              onToggle={() => setOpen(open === job.slug ? null : job.slug)}
              onApply={() => applyTo(job)}
            />
          ))}
        </div>

        {jobs.length === 0 && (
          <p className="mt-6 rounded-2xl border border-line bg-bg-2/60 p-6 text-fg-2">
            No open role matches that combination today. Clear the filters, or send a general application below — we read every one and
            keep it on file for the next posting.
          </p>
        )}
      </Section>

      <Section id="apply" tone="muted">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.3fr] lg:items-start">
          <SectionHeading
            eyebrow="Apply"
            size="md"
            title="Three steps, no applicant tracking maze."
            description="We keep hiring as human as the work. You will hear back from a person, not an auto-reply."
          >
            <div className="w-full space-y-3">
              {[
                ["01", "Send this form", "Your resume, the role, and a couple of lines on what you want to fix in the revenue cycle."],
                ["02", "A working call", "A conversation with the team lead for that role: your experience, our workflows, honest questions both ways."],
                [
                  "03",
                  "A practical exercise",
                  "A short, realistic task from the role — reading a remittance, planning an A/R queue — so we both see the fit.",
                ],
              ].map(([n, t, d]) => (
                <div key={n} className="flex gap-4">
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full border border-accent bg-bg font-mono text-[11px] text-accent">
                    {n}
                  </span>
                  <div>
                    <p className="font-medium text-fg">{t}</p>
                    <p className="text-sm text-fg-2">{d}</p>
                  </div>
                </div>
              ))}
            </div>
          </SectionHeading>
          <Reveal delay={0.1} id="apply-form">
            <JobApplicationForm role={role} onRoleChange={setRole} />
          </Reveal>
        </div>
      </Section>
    </>
  );
}

/** One posting. Header is the disclosure button; the panel below it is always in the HTML. */
function JobCard({ job, open, onToggle, onApply }: { job: Job; open: boolean; onToggle: () => void; onApply: () => void }) {
  const panelId = `job-${job.slug}`;
  return (
    <article id={job.slug} className={cn("scroll-mt-28 rounded-2xl border bg-bg-2/40 transition-colors", open ? "border-accent/40" : "border-line")}>
      <h3>
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={open}
          aria-controls={panelId}
          className="flex w-full items-start justify-between gap-6 p-5 text-left lg:p-6"
        >
          <span className="min-w-0">
            <span className="flex flex-wrap items-center gap-2">
              <Tag tone={job.workplace === "remote" ? "accent" : "neutral"}>
                <MapPin className="size-3" aria-hidden /> {WORKPLACE_SHORT[job.workplace]}
              </Tag>
              <Tag>{job.department}</Tag>
              <Tag>{job.employmentType}</Tag>
              <Tag tone={job.openings > 1 ? "positive" : "neutral"}>
                <Users className="size-3" aria-hidden /> {job.openings} {job.openings === 1 ? "opening" : "openings"}
              </Tag>
            </span>
            <span className={cn("mt-3 block font-display text-xl font-semibold", open ? "text-accent" : "text-fg")}>{job.title}</span>
            <span className="mt-1.5 block max-w-2xl text-sm leading-relaxed text-fg-2">{job.summary}</span>
            <span className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-fg-3">
              <span className="inline-flex items-center gap-1.5">
                <CalendarDays className="size-3.5" aria-hidden /> Posted {formatPosted(job.posted)}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="size-3.5" aria-hidden /> {job.shift}
              </span>
            </span>
          </span>
          <span
            className={cn(
              "inline-flex size-9 shrink-0 items-center justify-center rounded-full border border-line transition-transform duration-500 ease-out-expo",
              open && "rotate-45 border-accent text-accent",
            )}
            aria-hidden
          >
            <Plus className="size-4" />
          </span>
        </button>
      </h3>

      <motion.div
        id={panelId}
        initial={false}
        animate={open ? { height: "auto", opacity: 1 } : { height: 0, opacity: 0 }}
        transition={{ duration: 0.4, ease: EASE }}
        className="overflow-hidden"
        inert={!open}
      >
        <div className="border-t border-line px-5 pb-6 pt-6 lg:px-6">
          <dl className="mb-6 grid gap-4 rounded-xl border border-line bg-bg p-4 sm:grid-cols-3">
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-fg-3">Location</dt>
              <dd className="mt-1 text-sm text-fg">{WORKPLACE_LABEL[job.workplace]}</dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-fg-3">Hours</dt>
              <dd className="mt-1 text-sm text-fg">{job.shift}</dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-[0.12em] text-fg-3">Team</dt>
              <dd className="mt-1 text-sm text-fg">
                {job.department} · {job.employmentType}
              </dd>
            </div>
          </dl>

          <div className="grid gap-8 lg:grid-cols-2">
            <div>
              <p className="eyebrow mb-3">What you will do</p>
              <ul className="space-y-2">
                {job.responsibilities.map((r) => (
                  <li key={r} className="flex gap-2.5 text-sm leading-relaxed text-fg-2">
                    <span className="mt-[7px] size-1.5 shrink-0 rounded-full bg-accent" aria-hidden />
                    {r}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="eyebrow mb-3">What we are looking for</p>
              <ul className="space-y-2">
                {job.requirements.map((r) => (
                  <li key={r} className="flex gap-2.5 text-sm leading-relaxed text-fg-2">
                    <span className="mt-[7px] size-1.5 shrink-0 rounded-full bg-fg-3" aria-hidden />
                    {r}
                  </li>
                ))}
              </ul>
              {job.preferred && (
                <>
                  <p className="eyebrow mb-3 mt-6">Nice to have</p>
                  <ul className="space-y-2">
                    {job.preferred.map((p) => (
                      <li key={p} className="flex gap-2.5 text-sm leading-relaxed text-fg-2">
                        <span className="mt-[7px] size-1.5 shrink-0 rounded-full bg-fg-3/50" aria-hidden />
                        {p}
                      </li>
                    ))}
                  </ul>
                </>
              )}
            </div>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-4">
            <a
              href="#apply-form"
              onClick={onApply}
              className="inline-flex h-12 items-center gap-2 rounded-full bg-accent px-6 text-[15px] font-medium text-accent-fg shadow-e2 transition-all hover:shadow-glow hover:brightness-110"
            >
              Apply for this role
              <ArrowRight className="size-4" aria-hidden />
            </a>
            <p className="text-sm text-fg-3">Opens the form below with this role selected.</p>
          </div>
        </div>
      </motion.div>
    </article>
  );
}
