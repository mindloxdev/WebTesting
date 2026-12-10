import Link from "next/link";
import { ShieldAlert } from "lucide-react";
import { CONSENT_TEXT, CONSENT_VERSION, DISCLAIMER } from "@/data/jobs";
import { CONTACT } from "@/data/site";
import { Section, SectionHeading } from "@/components/ui/Section";
import { Reveal, RevealGroup, RevealItem } from "@/components/ui/Reveal";

/**
 * The Job Application Disclaimer, linked from the consent checkbox on the
 * application form.
 *
 * A server component, and deliberately not collapsed behind a disclosure:
 * someone is being asked to agree to this sentence, so the text has to be on
 * the page they agreed on, visible without JavaScript, at a stable anchor.
 */
export function CareersDisclaimer() {
  return (
    <Section id="disclaimer" tone="muted">
      <SectionHeading
        eyebrow="Job Application Disclaimer"
        size="md"
        title="What you are agreeing to when you apply."
        highlight="when you apply."
        description="The sentence next to the checkbox on the application form, in full, and the terms behind it. Nothing here is hidden in a link you cannot read."
      />

      <Reveal delay={0.1} className="mt-10">
        <blockquote className="rounded-2xl border border-accent/30 bg-accent-soft/40 p-6">
          <p className="text-[15px] leading-relaxed text-fg">&ldquo;{CONSENT_TEXT}&rdquo;</p>
          <footer className="mt-3 font-mono text-[11px] uppercase tracking-[0.12em] text-fg-3">
            Version {CONSENT_VERSION} · recorded with every application
          </footer>
        </blockquote>
      </Reveal>

      <RevealGroup className="mt-8 grid gap-4 lg:grid-cols-2" staggerChildren={0.05}>
        {DISCLAIMER.map((d) => (
          <RevealItem key={d.title} className="rounded-2xl border border-line bg-bg p-6">
            <h3 className="font-display text-lg font-semibold text-fg">{d.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-fg-2">{d.body}</p>
          </RevealItem>
        ))}
      </RevealGroup>

      <Reveal delay={0.1} className="mt-8">
        <div className="flex flex-col gap-3 rounded-2xl border border-line bg-bg p-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="flex items-start gap-2.5 text-sm text-fg-2">
            <ShieldAlert className="mt-0.5 size-4 shrink-0 text-accent" aria-hidden />
            Questions about any of this, or want your application deleted? Email us at{" "}
            <a href={CONTACT.emailHref} className="font-medium text-fg underline decoration-line underline-offset-[3px] hover:text-accent">
              {CONTACT.email}
            </a>
          </p>
          <Link
            href="/privacy"
            className="shrink-0 text-sm font-medium text-fg underline decoration-line underline-offset-[3px] hover:text-accent"
          >
            Read the Privacy Policy
          </Link>
        </div>
      </Reveal>
    </Section>
  );
}
