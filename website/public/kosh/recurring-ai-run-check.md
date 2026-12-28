# Check that a recurring AI task actually did its job

Version 1.0 · Kramaniti Kosh

> How to use this file: fill in the Working template for one recurring AI task that your team relies on. Compare the expected run with its actual result and the destination, not just the task's green status or the absence of a notification. A small shared sheet and a named reviewer are enough to start.

## Intended outcome

A record of whether each expected AI task run covered the correct inputs, produced the required outcome and reached the right destination. Distinguish a genuinely quiet run from a missed, incomplete or unverified run, and decide what to do about the gap before repeating an action or relying on stale information.

## Before you begin

- One scheduled or recurring AI task with a specific business outcome, such as a daily stock exception report, an enquiry digest or a weekly project update.
- Its saved instructions, trigger, time zone, intended data coverage, permitted sources and destination.
- Access to whatever run history and destination evidence the chosen system actually exposes; no extra access should be granted merely to fill this sheet.
- An agreed time by which the result is useful, a named owner and a manual fallback when that time is missed.
- An approved test or sample destination for checking changes without contacting customers, spending money or altering live records.

If you do not have reliable access to execution or delivery evidence, record the limitation. Do not treat missing evidence as a successful run.

## How to use

1. Write down what each occurrence must achieve, including its data window, expected source freshness, time zone, destination and when a quiet result is legitimate.
2. At the agreed review time, look up the specific expected occurrence in available task history. Record what actually started, completed or failed. Keep the original occurrence and any later retry separate.
3. Check that the result used complete, current inputs and actually answers the task. Look at the destination if the outcome requires a document, message or another handoff. A completion status is not the same as evidence that the business outcome happened.
4. Classify the occurrence as verified, quiet verified, late or missing, failed or incomplete, or destination unverified. Decide what needs attention and who owns the next step.
5. Before any retry, determine whether the first attempt already changed a record or reached a destination. If you cannot establish that, do not blindly repeat it. Use the manual fallback or have the owner reconcile the result.
6. Review exceptions at the agreed interval. Record a bounded change to the task, source or review process and test it on safe material before enabling it for live work.

## Working template

### 1. Agree the run contract

Business or team:

Task name and saved instruction version:

Business outcome (one sentence):

Who reviews or uses the outcome:

Owner and backup:

Expected schedule, time zone and any known holidays or exclusions (or the exact recurring trigger):

Coverage key for each occurrence (for example task name + business date in the agreed time zone, or week ending date):

Reporting/data window (start and end, including whether boundaries are inclusive):

Approved source(s), expected version/freshness or completeness:

What the task may read:

What it may produce, and approved destination:

What it must never change, send or approve:

When a result or alert is required:

When silence is permitted, and the evidence that proves a quiet result:

Latest useful result time, in the agreed time zone:

Grace period for run startup or evidence availability:

Who checks for a missed result at the useful deadline (independent of the task being checked):

Manual fallback and owner if that deadline is missed:

Where the run record and evidence will be kept, and who may see them:

### 2. Define evidence of a successful occurrence

| Check | Expected evidence | Where to check it |
| --- | --- | --- |
| Right occurrence | Expected coverage key, start time, instruction version | [Run history or independently kept record] |
| Input coverage | Approved source version/time; window covered; no unexplained gaps | [Source and result] |
| Outcome | Required fields, correct report/result or explicit no-change finding | [Result or review record] |
| Handoff | Correct artifact or message at the approved destination, where required | [Destination or receipt] |
| Human control | Required approvals respected; no unexpected actions | [Decision record / output] |

Do not require logs your provider does not expose. Record what is unavailable and use an independent check where possible. If a field is essential and cannot be verified, the run remains unverified.

For monitors that should only notify when something changes, no notification is permitted only when all required sources were checked for the correct period, the defined condition did not occur, and a reviewer can see the evidence of this. A blank result is not a no-change finding.

### 3. Reconcile expected and actual runs

Record one line per expected occurrence, and use a separate attempt ID for every rerun. Keep original observations even after recovery. Use actual timestamps with time zone, never today's date in place of the period covered.

| Expected key / due time | Attempt ID and actual start / finish | Run status shown | Source coverage and evidence | Output / destination evidence | Reviewer classification | Next step / owner |
| --- | --- | --- | --- | --- | --- | --- |
| [Business date or event key] | [ID; times; not visible] | [Status as displayed / unknown] | [Complete/current, incomplete/stale, unknown; link] | [Result and delivery/review evidence or unknown] | [See below] | [Action and owner] |
| | | | | | | |

Use these classifications:

- **Verified:** expected occurrence, required source coverage, usable result and any required handoff all evidenced. If it finished after the useful deadline, record the lateness separately.
- **Quiet verified:** the no-notification rule applied; source coverage and negative finding were evidenced. No handoff was required.
- **Late or missing:** the useful deadline passed and no matching usable result was confirmed. A run still in progress may be late without having failed. Record whether it started and what is unknown.
- **Failed or incomplete:** the system recorded a failure or the business check found missing, stale or contradictory inputs or an unusable result. A displayed success cannot override this finding.
- **Destination unverified:** the expected output or action was reported, but the required destination outcome is not established. A queued, accepted or processing acknowledgement does not establish delivery.

If more than one classification applies, record all relevant observations and pick the most urgent unresolved one as the primary classification. For an occurrence before its deadline, use pending rather than guessing the outcome.

### 4. Decide what to do when a run is not verified

- Expected occurrence and attempt ID:
- What is missing or wrong:
- Latest useful result time:
- Has the first attempt made any external change or sent anything? yes / no, verified / unknown
- Evidence checked for an existing artifact, record or delivery:
- If a retry is proposed, same coverage key and authorised destination:
- How duplicate writes or notifications will be prevented (or why a retry is not safe):
- Manual fallback and owner:
- Decision: wait until [time] / use manual fallback / correct and test / approved retry / pause future runs / retire task
- Named owner, decision time and next review:
- Recovered result, actual coverage and destination evidence:
- Was the missed business deadline already breached? [Yes/no/unknown]

Do not start another run merely because the result looks absent. Check the original attempt and destination first. A retry can send a duplicate message, create a second file, cost more, or repeat a live change. If the effect is uncertain, hold the retry and let the owner reconcile. A manual fallback must use the same destination and approval limits unless the owner explicitly authorises a different process. Do not automatically widen permissions, change live records or send consequential messages to repair a failed run.

### 5. Review the operating pattern

Review interval:

Number of expected occurrences in the review window:

Verified on time:

Quiet verified on time:

Late but subsequently verified:

Open or unverified occurrences (list coverage keys):

Any missed business deadlines (including recovered late runs):

Most important repeated cause, or unknown:

Smallest change to make the next run checkable:

Owner, safe test inputs and expected result:

Decision to change instructions or schedule, with approval and version:

Next review date:

Use counts only when the expected occurrences and evidence cover the entire review window. Count distinct coverage keys, not attempts. Verified on time, quiet verified on time, late but subsequently verified, and still open/unverified should reconcile to the expected total; a recovered late run may also count as a missed deadline. Do not calculate a reliability rate from a partial log.

## Demonstration

This is an illustrative scenario, not a client case study or a measured result. All inputs, times and outcomes are fictional; no scheduled job, stock system or notification service was connected or tested.

### Sample inputs

A small fictional Bengaluru packaging shop asks its assistant to check a shared stock snapshot each weekday at 9:00 AM IST and prepare an internal exception draft if any item is below its agreed reorder threshold.

- Coverage key: inventory-watch + business date in IST.
- Approved input: stock snapshot for that business date, updated by 8:45 AM IST; all three authorised item rows must be present. The approved minimum for cartons is 10 units; for tape 5; for labels 20. Alert condition: strictly below minimum.
- Expected result by 9:20 AM IST: a review-ready draft in the named internal folder if anything is below its threshold, otherwise a record of all three items and the no-change conclusion in the run history; no notification for a verified quiet run.
- Does not place orders, update stock or send supplier messages. The stock lead reviews evidence by 9:20 AM and manually reads the stock sheet if necessary.

Fictional observed evidence:

| Business date | Current stock snapshot | Run and result evidence |
| --- | --- | --- |
| 21 Dec 2026 | 21 Dec, 8:40 IST; cartons 8, tape 7, labels 25 | Attempt A1 finished 9:06; draft in approved folder at 9:07 saying cartons 8 < 10. |
| 22 Dec 2026 | 22 Dec, 8:42 IST; cartons 12, tape 5, labels 25 | Attempt B1 finished 9:04; dated result records all three values and no exception. No draft required. |
| 23 Dec 2026 | 23 Dec snapshot not yet accessible | Attempt C1 marked successful 9:03; result says no exceptions using the 22 Dec snapshot. No notification. |

### Example output

| Expected occurrence / due | Attempt | Evidence | Classification | Next step |
| --- | --- | --- | --- | --- |
| 21 Dec / 9:20 IST | A1 | All 3 current rows; 8 is below 10; draft exists in internal folder | Verified on time | Lead reviews draft. No order is placed. |
| 22 Dec / 9:20 IST | B1 | All 3 current rows; tape equals but is not below 5; explicit no exception | Quiet verified on time | No notification needed. Keep dated result. |
| 23 Dec / 9:20 IST | C1 | Displayed success, but source is one business day stale; no proof current items were checked | Failed or incomplete; deadline missed | Lead uses manual fallback on approved current source when accessible; do not claim no exception. |

[Recommendation] C1 is not a quiet verified run. Check why today's snapshot was inaccessible and whether any draft or other action was produced. No automatic retry; wait for the authorised stock lead to reconcile the current snapshot and approve a repeat or use the manual process. The new result would require an attempt ID C2 with the original 23 Dec coverage key, and must retain the original missed deadline. A rerun using the later day's snapshot is not recovery for the missed day.

Paper review: 3 expected occurrences = 1 verified on time + 1 quiet verified on time + 0 late recovered + 1 open/unverified. One missed business deadline. These are demonstration counts, not observed service performance. The missed result remains open until evidence of the actual date's coverage and owner decision is recorded.

## Quality check

- Each expected occurrence has a defined coverage key, time zone, useful deadline and named reviewer; no unexplained gaps are silently treated as successes.
- Every verified or quiet verified result has current, permitted source coverage, usable result evidence and any required destination evidence.
- A quiet classification requires both the completed check and an explicit negative result against the agreed condition.
- Green task status, stale data, absent notifications and accepted-for-processing signals do not override missing evidence.
- Before any approved retry, original effects are reconciled and duplicate risk is addressed; original attempt and deadline are retained.
- Open gaps have an owner and next action. Summary counts reconcile by expected occurrence, not attempts, and uncertain results remain visible.

## Limits and human review

This sheet is a lightweight operational review, not a monitoring service or proof that an AI result is factually correct. It cannot guarantee execution, source availability, notification delivery or visibility into a provider's history. Some tasks cannot expose all required evidence; decide with the owner whether the task is safe to rely on or should remain manual. Retain only approved evidence and avoid credentials or private records in logs. Payment, live records, customer promises and consequential actions remain under the appropriate named person's control.

## Edition notes

New in Kosh at version 1.0. Provider-neutral Markdown instructions; no installation or service compatibility implied. The demonstration is a reasoned paper walkthrough, not live runtime testing. Reuse terms have not yet been published.
