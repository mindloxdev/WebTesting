---
title: "The CO-97 denial: building the prior-auth check into scheduling, step by step"
excerpt: "CO-97 is not an authorization denial — it is a bundling decision, and both checks belong at scheduling. A six-step workflow for flagging risky services at booking, checking the payer's rule for the code pair, and keeping the two tracks apart."
category: "Denials"
date: "2026-12-09"
author: "sandy-kaur"
---

It is a scene every billing team knows. The procedure went fine. The patient has gone home, the room has been turned over, the notes are signed. Two or three weeks later the remittance arrives, and next to one of the services on the claim sits a code nobody wanted to see: **CO-97**.

CO-97 is a claim adjustment reason code, and in plain language it means this: *the benefit for this service is included in the payment or allowance for another service that has already been adjudicated.* Read that carefully. The payer is not saying the service was unnecessary. It is not saying the documentation was weak. It is saying something colder: **we already paid for this — inside the payment for the other procedure.**

Two things CO-97 is not. It is not a medical-necessity denial, and — this distinction drives everything that follows — it is **not a prior-authorization denial**. A missing authorization is reported under a different reason code altogether: CARC 197, "precertification/authorization/notification/pre-treatment absent" (an authorization that was exceeded is CARC 198). A claim can carry a valid authorization for every service on it and still draw CO-97, because CO-97 is about how the payer *pays for code pairs* — its bundling rules — not about whether permission was obtained in advance. The workflow in this article therefore runs two separate checks at scheduling, and they must never be merged into one: a **bundling check**, which is the check that prevents CO-97, and an **authorization check**, which prevents authorization denials such as CO-197. [1][2]

That is why CO-97 stings more than most denials. The practice delivered the care — the room, the staff's time, the supplies — and the denial is not for a percentage of the service. It is for the full amount. The revenue is simply gone, unless someone fights for it. And as we will see, by the time the denial arrives, the fight is already half lost.

## Why CO-97 happens — and why billing cannot fix it

CO-97 rarely comes from carelessness. In our daily work, it comes from three ordinary gaps:

- **The separate service was never flagged.** A second procedure was added to the visit — clinically sensible, properly performed — but nobody marked it for the two checks it needed: a bundling check (does this payer pay for it separately from the primary procedure at all?) and, separately, an authorization check (does it need its own authorization, and its own supporting documentation?).
- **The payer's bundling rule was never checked.** Every payer has its own view of which code pairs it pays separately and which it bundles by default. If that rule is not checked for the specific pair on the claim, the first time the practice learns it is on the remittance.
- **The note covers the main procedure only.** The medical-necessity documentation explains the primary service in detail and mentions the additional service in passing. When the payer bundles the two, there is nothing in the record that argues they were separate.

Notice what all three have in common: they happen **before** the claim exists. Billing discovers CO-97 after the fact — the most expensive place to discover anything. Appeals are possible, but the numbers are not encouraging. Industry reporting summarized in the *Journal of AHIMA* puts the share of returned claims that are never resubmitted at **as many as 60%**. [5] And fighting a denied claim is getting more expensive: Premier's national survey of hospitals and health systems found the average administrative cost of fighting one denied claim rose to **$57.23 in 2023, up from $43.84 in 2022** — a hospital and health-system figure, so an individual practice's own rework cost will differ, but the direction is the same. [6] Add the timely-filing clock running in the background, and the pattern is clear: a CO-97 caught late is usually a CO-97 written off.

Billing cannot fix this, because billing was never where the problem lived. The problem lived at scheduling.

## The fix: move the check to scheduling

The principle is simple enough to say in one sentence: **the checks that prevent CO-97 — and, separately, the authorization check — belong at scheduling, not in billing rescue.**

One distinction matters here, and it is worth stating plainly: an authorization is not a guarantee against CO-97. A service can be fully authorized and still be bundled into another procedure's payment if the payer's bundling rule says so, because authorization answers "may this service be performed?" while bundling decides "will this service be *paid separately*?" That is why the check at scheduling has two distinct parts, recorded separately: the payer's bundling rule for that code pair (the CO-97 check), and the authorization itself (the check that prevents authorization denials such as CO-197). Passing one check says nothing about the other.

In most practices, authorization questions are asked when the claim is being prepared — or worse, after it denies. By then, every option is a recovery option. The alternative is to ask the question at the moment the appointment or procedure is booked: *does this service need its own authorization, and does this payer pay for it separately at all?* Asked on booking day, that question has time to do its work.

Time matters here, because — on the authorization track — payers now work to deadlines of their own. Under the CMS Interoperability and Prior Authorization Final Rule (CMS-0057-F), **impacted payers** must send standard prior authorization decisions within **7 calendar days** and expedited (urgent) decisions within **72 hours**, for medical items and services (the rule's prior authorization policies do not apply to drugs). "Impacted payers" has a specific meaning: Medicare Advantage organizations, state Medicaid and CHIP fee-for-service programs, and Medicaid and CHIP managed care entities. Qualified Health Plan issuers on the Federally-facilitated Exchanges are excluded from these decision timeframes, and commercial payers outside the rule are governed by their own contracts and policies, not by CMS-0057-F. These timeframe requirements apply from January 1, 2026, and in certain program-specific circumstances a timeframe may be extended by up to 14 additional calendar days. [3][4]

Two limits on those deadlines matter for this workflow. First, they govern **prior authorization decisions only** — they do not set any deadline for a bundling determination, a claim adjudication, or a CO-97 appeal, and meeting them does not prevent a CO-97. Second, the windows are only useful if the request goes in early enough to use them. A request submitted the day before the procedure leaves no room for a denial, a correction, and a resubmission. A request submitted at booking leaves room for all three.

## The workflow, step by step

Here is the workflow we build with practices, in the order it happens.

### Step 1 — Flag the risky services at booking

Keep a short list, per specialty, of the services that commonly draw CO-97: add-on procedures, same-day multiples, and services that payers routinely bundle into a primary procedure. The list does not need to be long — for most practices it fits on one page. What matters is that the scheduler checks **the list, not memory**. Memory is how a service gets booked, performed, and billed without anyone ever asking whether it stood on its own. When a booked service is on the list, it triggers the rest of this workflow automatically.

### Step 2 — Check the payer's rule for that code pair

This step is the CO-97 check, and it is a bundling lookup — not an authorization lookup. Done once and recorded permanently, it answers one question: **does this payer pay for this code pair separately, or does it bundle the second service into the primary procedure by default?** For Medicare and Medicaid, start with the National Correct Coding Initiative (NCCI) procedure-to-procedure (PTP) edits for the pair, and read the edit's Correct Coding Modifier Indicator (CCMI): a CCMI of **0** means no modifier can make the pair separately payable; a CCMI of **1** means separate payment may be possible when a clinically appropriate NCCI-associated modifier is reported and the record supports it. Commercial payers may apply NCCI or their own bundling and global-package policies, so the payer's own policy for the pair is the final word for that payer. [2] The answer differs by payer and by code pair, which is exactly why it must be written down — on a per-payer template, so the next scheduler does not have to rediscover it. If the payer bundles the pair by default (or the CCMI is 0), the practice knows before the service is delivered, and can decide with full information whether to seek an exception or proceed knowing the second service will not be paid separately. Whether the service *also* needs its own authorization is a separate question, answered in Step 3 — a "yes" or "no" there does not change the bundling answer recorded here.

### Step 3 — Confirm the authorization covers the specific service

An authorization for the visit is not an authorization for the additional procedure. This sounds obvious; in practice it is one of the most common assumptions behind authorization denials. Verify that the authorization on file actually **names the service being scheduled** — the specific code, not just the episode of care. If the original authorization covers the primary procedure only, request the addition while there is still time on the clock, not after the remittance explains the problem. But keep the two tracks separate in your mind and in the record: completing this step protects against an authorization denial (CO-197 if the authorization is absent). It does **not** unbundle anything. If Step 2 showed the pair is bundled, separate payment still depends on the bundling rule — on a CCMI of 1 with an appropriate modifier and documentation of a distinct service, for example — and never on the authorization alone.

### Step 4 — Attach the medical-necessity note up front

Diagnosis. Conservative treatment already tried. Why this service is separate from, and necessary in addition to, the main procedure — and, where a modifier will be needed to bypass a bundling edit, the facts that make it a *distinct* service: a separate session, a separate anatomic site, or a separate encounter, as the record actually shows. All of it documented **before** the authorization request goes out — not reconstructed weeks later for an appeal, when the clinician is trying to remember a patient they have seen forty appointments since. A complete note submitted up front does two jobs on the two separate tracks: it supports the authorization decision, and it becomes the record that defends separate payment if the payer bundles the service anyway. A note alone, however, does not override a bundling edit — if the pair's indicator is 0, no documentation makes it separately payable.

### Step 5 — One owner, one log

Every flagged service gets a named owner — a person, not a department — who carries both of its checks from booking to decision. That owner keeps a simple log with the two tracks in separate columns: for the **bundling track**, the code pair, the bundling result (NCCI edit and CCMI, or the commercial payer's policy), and any modifier planned; for the **authorization track**, the date submitted, the decision deadline where one applies (7 calendar days, or 72 hours if expedited, for impacted payers under CMS-0057-F), and the outcome. The log is what turns a payer delay from a surprise into an escalation: when an impacted payer passes its CMS-0057-F deadline with no authorization decision, the log entry is the evidence and the prompt for the follow-up call the same day. Note the deadline column belongs to the authorization track only — there is no CMS-0057-F clock on a bundling question.

### Step 6 — Weekly pending review

Fifteen minutes, once a week, non-negotiable. Every open item gets looked at on both tracks: which authorization requests are aging toward their decision deadline, and which flagged code pairs are still waiting on a bundling answer or a planned modifier? Authorization requests approaching their deadline get escalated that day, while escalation can still change the outcome; a bundling question left unanswered gets chased before the service date, not after it. Decided items get closed in the log, so the pending list only ever shows live work. This short meeting is the cheapest denial-prevention tool in the workflow — and the one practices most often skip, right up until a CO-97 reminds them why it exists.

None of these steps requires new software or new staff. They require the check to happen where the information still has time to matter.

## What it is worth

The arithmetic is not subtle. The check costs a few minutes at scheduling: a list lookup, a payer-rule check, a note attached before submission instead of after. The denial costs the whole service — plus, if the practice fights it, the administrative cost of working the denial (in Premier's hospital and health-system survey, an average of $57.23 per denied claim in 2023 [6]) for a claim that, as the *Journal of AHIMA* reporting shows, stands a significant chance of never being resubmitted at all. [5]

Practices that run this workflow see the effect in a number we watch closely: the clean-claim rate. At Pro Health Care Advisors ours runs at **98.5%** — our own company-reported figure, tracked on our [published benchmarks](https://prohealthcareadvisors.com/medical-billing-credentialing-benchmarks-2026/) page [7] — not because our appeals are heroic, but because most denials are prevented before they can happen. Prevention is quiet. It produces no dramatic recovery stories. It simply produces claims that pay the first time.

> CO-97 is not a billing problem. It is a scheduling problem that billing inherits.

If your team wants the broader picture of how prior authorization fits into denial prevention, the companion post on [prior authorization denials](/blog/prior-authorization-denials) covers the five ways an authorization fails even when someone obtained one, and Mindlox AI's [prior authorization service](/prior-authorization) runs the requirement check at scheduling rather than at billing.

Move the check to where the problem starts, and the denial mostly stops arriving.

## References

1. X12, [*Claim Adjustment Reason Codes*](https://x12.org/codes/claim-adjustment-reason-codes) — official definitions relied on in this article: code **97** ("The benefit for this service is included in the payment/allowance for another service/procedure that has already been adjudicated"), code **197** ("Precertification/authorization/notification/pre-treatment absent") and code **198** (precertification/authorization exceeded).
2. Centers for Medicare & Medicaid Services, [*National Correct Coding Initiative (NCCI) Policy Manual*, Chapter 1](https://www.cms.gov/files/document/2026-medicaid-ncci-chapter-1-policy-manual.pdf) — NCCI procedure-to-procedure (PTP) edits, Correct Coding Modifier Indicators (CCMI 0 = no modifier can bypass the edit; CCMI 1 = an NCCI-associated modifier may be used under appropriate clinical circumstances), and NCCI-associated modifiers.
3. Centers for Medicare & Medicaid Services, [*Fact Sheet: CMS Interoperability and Prior Authorization Final Rule (CMS-0057-F)*](https://www.cms.gov/newsroom/fact-sheets/cms-interoperability-and-prior-authorization-final-rule-cms-0057-f), January 17, 2024 — impacted payers (excluding QHP issuers on the FFEs) must send prior authorization decisions within 72 hours for expedited (urgent) requests and seven calendar days for standard (non-urgent) requests.
4. Centers for Medicare & Medicaid Services, [*Improving Prior Authorization Processes*](https://www.cms.gov/initiatives/burden-reduction/overview/interoperability/frequently-asked-questions/improving-prior-authorization-processes) (CMS-0057-F frequently asked questions) — scope of the decision timeframes: they apply to prior authorization for medical items and services, excluding drugs; they do not apply to QHP issuers on the FFEs; compliance from January 1, 2026; certain program-specific extensions of up to 14 additional calendar days.
5. Poland, L., and Harihara, S., ["Claims Denials: A Step-by-Step Approach to Resolution"](https://journal.ahima.org/page/claims-denials-a-step-by-step-approach-to-resolution), *Journal of AHIMA*, April 25, 2022 — reporting industry averages that nearly 20 percent of all claims are denied and as many as 60 percent of returned claims are never resubmitted.
6. Premier, Inc., ["Claims Adjudication Costs Providers $25.7 Billion"](https://premierinc.com/newsroom/policy/claims-adjudication-costs-providers-257-billion-18-billion-is-potentially-unnecessary-expense), February 24, 2025 — national survey of 280 hospitals (2023 claims): the average administrative cost of fighting a denied claim rose from $43.84 per claim in 2022 to $57.23 per claim in 2023. This is a hospital and health-system figure, not a practice-level rework cost.
7. Pro Health Care Advisors, [*Medical Billing & Credentialing Benchmarks 2026*](https://prohealthcareadvisors.com/medical-billing-credentialing-benchmarks-2026/) — the author's own company benchmarks page, where the 98.5% clean-claim rate quoted above is tracked and self-reported.
