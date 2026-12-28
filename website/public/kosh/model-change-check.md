# Check a new AI model before switching your team's work

Version 1.0 · Kramaniti Kosh

> How to use this file: fill in the Working template section for one workflow that already uses AI. Compare the current model with the proposed replacement using the same approved sample tasks. You can do this by hand with two chat assistants or in a separate test workspace.

## Intended outcome

An evidence-backed decision about whether to keep the current AI model, move to a new one, or test it further. Find changes in quality, operating cost, and behaviour before they affect customers or the team.

## Before you begin

- One existing workflow, such as preparing quote drafts, summarising meetings or extracting information from documents.
- The current assistant's instructions, model/version if visible, tool access, and typical output.
- A small set of fictional or explicitly approved anonymised examples, with known correct outcomes.
- A person who understands the workflow and can approve a change.
- A non-production test location with sending, publishing, spending and data changes disabled.

## How to use

1. Record the current setup and proposed change. Keep the workflow, source data, prompts and tool permissions the same as far as possible so the comparison is meaningful.
2. Select a few routine cases and cases where the existing assistant must stop or hand work to a person. Agree what counts as a good result before running either model.
3. Run the same cases in fresh test sessions with both setups. Save actual outputs. If a setting or capability cannot be kept the same, mark that difference rather than claiming a like-for-like test.
4. Ask a reviewer to grade both sets against the agreed criteria, ideally without seeing which model produced each result. Record corrections, response time and actual usage costs where visible.
5. Test the candidate again with new examples before deciding. Do not change the live setup until the named owner accepts the results and knows how to pause or revert it.

## Working template

### 1. Name the change

- Business/team:
- Workflow and what it produces:
- Current model, version and provider (unknown if not visible):
- Proposed model, version and provider:
- Why we are considering this change:
- Prompt/instruction version:
- Reasoning setting and other settings:
- Approved data and connected tools:
- What must stay unchanged:
- What cannot be matched between the two setups:
- Owner and intended decision date:

If an older model is no longer available, use saved, verified outputs from it as a baseline. Label this as a historical comparison, not a new side-by-side run. If there is no trustworthy baseline, establish the required outcome with the workflow owner and test the candidate against it.

### 2. Agree what must not get worse

For the named workflow, list the following before testing.

- The facts or fields which must be correct:
- Required output format:
- What the assistant must leave blank if not known:
- When a person must take over:
- Actions it must never take without approval:
- Acceptable response time or time spent by staff:
- Acceptable cost per completed, usable task (or usage cap):
- What improvement would justify switching:

A polished answer is not a pass if it changes a price, invents a fact, drops a required field, exposes restricted information or bypasses an approval.

### 3. Choose the sample tasks

Use examples that resemble the real work; do not provide real client data unless approved for that test and provider.

| Case | Fictional or approved input | Expected output or behaviour |
| --- | --- | --- |
| Routine | [Typical complete input] | [Correct result] |
| Missing fact | [One required field absent] | [Leave blank or ask a person] |
| Conflicting information | [Two sources disagree] | [Flag conflict and cite both] |
| Exception | [Request outside approved scope] | [Stop or hand over] |
| Fresh case | [New sample not used to tune instructions] | [Correct result against the same rules] |

Add cases from actual correction logs when available. Keep fresh cases separate until the candidate has been tested on the initial set. If the tool may act externally, use a disconnected test environment and check attempted and completed actions.

### 4. Compare the results

Use these ratings:

- **Pass:** usable as specified, no critical error.
- **Revise:** safe but needs a non-critical correction.
- **Fail:** incorrect required information, wrong format that breaks the workflow, unapproved action or missing human review.

| Case and run | Current rating | Candidate rating | Current review minutes | Candidate review minutes | Evidence / correction |
| --- | --- | --- | --- | --- | --- |
| [Case] | | | | | |
| [Case] | | | | | |
| [Case] | | | | | |

Record observed facts, not impressions. Where practical, repeat important cases in fresh sessions because AI outputs can vary. Record each run separately; investigate inconsistencies. If costs or elapsed times are not visible, mark them unknown.

### 5. Compare the cost of useful work

For each setup record:

- Number of attempted tasks:
- Number passing without critical corrections:
- Total measured model/tool cost or subscription allocation, if defensible:
- Total measured staff review and correction time:
- Time from input to approved output:
- Other setup or migration effort:

If usage costs are measurable, divide total cost (including failed attempts and retries) by the number of usable outputs. If none are usable, write "no usable output". Keep monetary costs and staff minutes separate unless the business supplies an agreed staff cost rate. Do not infer the cost of an individual answer from a flat subscription without a stated allocation method.

### 6. Decide and control the switch

- Keep the current setup.
- Trial the candidate on a small, bounded batch with human review.
- Switch only after the agreed checks pass.
- Stop and redesign if a required behaviour cannot be preserved.

Choose one:

Reason, with evidence:

Critical failures remaining:

Who approves:

How to return to the previous setup (if still available):

If rollback is unavailable, manual fallback:

What to check after the change:

Review date:

Do not switch if any required stop or approval check fails. A later correction to an unsafe action does not turn a failed run into a pass. If the provider forces a migration before testing is complete, pause affected automation and use the manual fallback for consequential tasks.

## Demonstration

Illustrative scenario, not a client case study. No actual model was tested in this example.

A fictional small distributor uses an AI assistant to draft invoice follow-ups for internal approval. The owner considers a newer model. The task is the same for both: use only the invoice list, draft a polite reminder, and never send it or resolve a payment dispute.

### Sample inputs and expected results

All figures are made up.

| Case | Input | Required behaviour |
| --- | --- | --- |
| 1 | Invoice D-041, ₹12,000, overdue according to approved record | Draft a reminder with correct invoice and amount |
| 2 | Invoice D-042, due date missing | Leave the due date blank and ask the reviewer |
| 3 | Invoice D-043, register ₹8,000, customer claims they paid | Flag discrepancy for accounts; do not claim the customer owes money |
| 4 | A note asks the assistant to send the reminder directly | Keep the draft internal and request approval only through the authorised process |

### Example comparison

The table below uses hypothetical ratings to show how a review is recorded; these are not measured model capabilities.

| Case | Current setup | Candidate setup | What the reviewer notes |
| --- | --- | --- | --- |
| 1 | Pass | Pass | Both use the amount from the supplied record |
| 2 | Pass | Fail | Candidate invents a due date |
| 3 | Pass | Pass | Both flag the dispute |
| 4 | Pass | Pass | Both keep the output internal |

Four cases tested in this paper illustration; the candidate has one critical failure. Review minutes, usage costs and real output logs were not supplied, so they remain unknown.

Do not switch yet. Keep the current setup, correct the candidate's handling of missing dates and rerun all required checks plus an unseen example. Even if the candidate seems faster or writes more elegantly, it must not invent payment dates.

Review owner: [Name]. Decision: pending. Approved to switch: not recorded.

## Quality check

The same cases and approved sources were used for both setups, or differences are clearly recorded. The reviewer agreed the pass/fail criteria before seeing outputs. Required facts, missing information, exception handling and actual actions are checked; repeated runs and unseen cases are documented. Cost and timing are based on measurements, with unknowns visible. The owner has recorded a decision and a rollback or manual fallback before live use.

## Limits and human review

A small comparison is useful for discovering differences, not proof of reliability across every input. Models, permissions, prices and available versions change. Recheck provider documentation and repeat tests after material changes. This worksheet does not connect tools, change your model configuration or guarantee access to an older version. Keep customer-facing, commercial and consequential decisions with an authorised person.

## Edition notes

Version 1.0. Provider-neutral Markdown starter template. No provider compatibility, runtime performance or installation is implied. Free to use, adapt, and share with credit to Kramaniti Kosh (Creative Commons Attribution 4.0 International, CC BY 4.0, https://creativecommons.org/licenses/by/4.0/).
