# Set a spending limit for one AI workflow

Version 1.0 · Kramaniti Kosh

> How to use this file: fill in the Working template for one recurring task or one agent run. You can use it in a text editor or ask your AI assistant to help with the worksheet using approved usage records. Do not give it permission to purchase credits, change billing settings or run paid tests.

## Intended outcome

A written cost boundary for one AI workflow that separates the cost of keeping a tool available from the additional cost of using it. The owner agrees how much one job may consume, what a useful result looks like, when to stop before the next paid action, and who decides whether to resume.

This is useful when a workflow makes multiple model calls, revises drafts, searches, generates assets or uses connected tools. A single job can require several attempts, including attempts that produce nothing usable. Having a monthly subscription is not the same thing as having unlimited capacity.

## Before you begin

- Choose one defined job and a unit of work: a reviewed enquiry reply, a processed document batch, a checked report or another observable outcome.
- Identify the person who owns the workflow and the person who can authorise spend. They may be the same person.
- Get the current plan, allowance, rate card and approved billing records for the actual account, project or workspace. Record the source and when it was checked. Do not paste a payment card, API key, secret or private customer data into this worksheet.
- Obtain safe examples of normal and difficult jobs. Start with fictional inputs and manually priced examples instead of buying credits or running live jobs.
- If a provider only shows total usage for a shared account, do not invent a per-job cost from it. Mark it as unattributed and begin with a conservative count or time limit.

## How to use

1. Define what counts as a finished, usable job and what the person reviewing it must check. A generation, tool call or partial draft is not necessarily a completed job.
2. Separate fixed subscriptions, included allowances, extra usage, external tool charges and human review time. Check how each is actually measured.
3. Agree one approved period budget and a per-job ceiling, in the same currency or credit units throughout. Include an allowance for fees and usage that has not appeared in billing yet.
4. Estimate the largest additional charge for the next permitted action, including tool calls and revisions. Before starting it, set aside that amount from the remaining job and period budgets. If you cannot estimate or bound the charge, pause instead of gambling on a successful run.
5. Reconcile the reservation against recorded usage. Put timeouts and uncertain charges into a separate pending state until verified. Do not automatically retry.
6. Decide whether the job is complete, should be handed to a person or needs an explicitly approved change to its budget. Compare the total measured cost with useful jobs completed, not with requests generated.
7. Keep a small ledger and a dated owner decision. Review the real billing evidence before increasing volume.

## Working template

### A. Name the job and its useful result

Business or team:

Workflow owner:

Spending approver:

Billing administrator:

Workflow, in one sentence:

Unit of work (one job):

What the reviewer must see before counting the job as useful:

What may never happen automatically (such as sending, spending, publishing or changing account settings):

Approved account, project or workspace (a non-secret identifier):

Review period and timezone:

Review date:

### B. Know which costs you are measuring

Fill only the rows that apply. Where a cost or its attribution cannot be verified, write **Unknown**. Keep monetary amounts and credits in separate ledgers unless the provider gives an authoritative conversion.

| Cost or constraint | Unit and amount | Evidence, date and scope | Who checks it |
| --- | --- | --- | --- |
| Fixed subscription or seat cost | [currency/period] | | |
| Included allowance and reset | [usage unit/time] | | |
| Extra capacity or credits | [currency or credits] | | |
| Metered model/API usage | [rate per billable unit] | | |
| Search, storage, media, external tools, hosting | [rate and limit] | | |
| Fees, taxes or currency conversion | [currency] | | |
| Human review and rework | [minutes; optional authorised labour rate] | | |
| Shared or unattributed usage | [reported amount, or Unknown] | | |

- Current billing/rate card source:
- Model, service tier and approved tools (if relevant):
- How usage is matched to this workflow:
- Billing latency, reset or expiry:
- Is the plan's allowance shared with other work?
- What could consume additional money without a separate purchase?
- Which limit only warns versus actually blocks usage?
- Who can see and change the controls?

Write down the fixed cost even when the jobs fit within included allowance. It is not a new charge for every job. Do not claim a job is free simply because it has no additional charge.

### C. Agree the boundary before work starts

Period:

Approved incremental spending ceiling:

Currency or credit unit:

Amount already committed to other work in the same pool:

Safety reserve for delayed or unmeasured costs:

Maximum incremental cost of one job:

Maximum attempts / model requests:

Maximum paid tool calls, if known:

Maximum elapsed time or review time:

Maximum planned jobs in the period:

Allowed fallback (smaller scope, manual work, waiting until reset):

Owner and contact for exceptions:

Is extra spending disabled, limited or unknown? Evidence:

If the platform has no per-job enforcement, say how a person or system will actually prevent another call. A written budget, alert or prompt is not a technical spend control. If an enforced control cannot be verified, do not describe it as enforced. Use a supervised trial without paid actions or keep the job manual.

### D. Reserve before the next action

For metered work, calculate using the active rates and caps, with appropriate precision.

- Estimate = maximum billable input × applicable input rate + maximum billable output × applicable output rate + bounded additional tool and service charges.
- Count billable units correctly (for example, per million tokens rather than per token). Include all chargeable components without counting the same units twice. Account for fees if applicable.
- Job funds available = job ceiling − confirmed incremental charges − outstanding reservations for this job.
- Period funds available = period ceiling − confirmed period charges − outstanding reservations across the period − other commitments not already counted − unallocated safety reserve.

Before the next action:

| Check | Record |
| --- | --- |
| Job and action ID | |
| Next action's purpose | |
| Price source and bounded quantity | |
| Estimate / reservation | |
| Available job funds before reserving | |
| Available period funds before reserving | |
| Remaining attempts, tool calls and time | |
| Decision | Permit within scope / Hold / Manual fallback |
| Person or trusted enforcement mechanism | |

Only proceed if the proposed action is authorised, useful, and fits **both** available budgets plus all other limits. For parallel work, reserve from a single authoritative balance atomically before dispatching; do not let independent workers each assume the full balance is available. If that cannot be implemented, run one at a time under a named controller.

For included-allowance-only tools, do not pretend that tokens, credits and message counts are interchangeable. Instead record the relevant visible allowance and stop condition, forbid extra spend and credit reload for the trial (verify the actual settings), and have a manual alternative for limits or unmeasurable usage.

### E. Keep the run and settlement ledger

Use one row per attempted or proposed action, including blocked actions and failed attempts.

| Job ID | Action / attempt | Started? | Reserved | Confirmed charge | Pending charge/reservation | Outcome and evidence | Next decision |
| --- | --- | --- | ---: | ---: | ---: | --- | --- |
| | | | | | | | |

Record charges from the provider's usage records or invoice using the real units, not an AI's estimate of its own cost. An estimate is not a charge.

- Known charge, successful or failed: record it once against the reservation; release only the unused amount. If costs exceed the estimate, stop new work and escalate.
- Authoritatively confirmed not charged: release the reservation once and record why.
- Unknown charge, including timeout: keep the reservation outstanding; pause further paid actions until reconciled. If the provider cannot attribute a charge precisely, retain uncertainty and escalate.
- A retry is a new action and needs a new decision and reservation. Do not let automatic retries spend outside the boundary.
- Use an existing job ID for reconciliation; record attempts under it, rather than counting the same completed job twice.
- Retain evidence of timeouts, failures, partial output and approvals, not secrets or unnecessary customer content.

### F. Review outcomes at the end of the period

| Measure | Result | Evidence |
| --- | --- | --- |
| Jobs started | | |
| Unique jobs accepted as useful | | |
| Jobs handed to a person / held / failed | | |
| Confirmed incremental cost of all attempts | | |
| Pending or unattributed cost | | |
| Fixed subscription cost (separate) | | |
| Human review/rework time | | |
| Confirmed incremental cost per accepted job | | |
| Actual billed total including fixed costs (if attributable) | | |

Confirmed incremental cost per accepted job = all confirmed incremental charges for the workflow during the period ÷ accepted unique jobs. Include failed attempts in the numerator. If accepted jobs = zero, report **Not calculable**, not zero. Where charges are pending, the result is incomplete, so do not promote it to a final unit cost. Do not double-count the fixed subscription or claim all shared costs belong to one workflow. Keep time in minutes unless the owner has agreed a labour rate and allocation method.

Decision: Keep the boundary / Reduce scope / Pause / Propose a new budget

Reason, using the measured results:

Unresolved usage or quality issues:

Named owner and date:

Next review date:

### G. Stop conditions

Stop and report the job, ledger state, partial output and next decision if:

- The next action does not fit either budget or would cross an attempt, time or tool limit.
- Its price, charging account, authoritative usage or allowed scope is unknown.
- An action times out and its charge is unresolved, or a measured charge exceeds its reservation.
- Work is repeating without improving the result, or a paid output would violate the quality or human approval boundary.
- A shared usage limit is reached, an unexpected tool is called, a payment request appears, or extra credits, auto-reload, higher plan, alternate account or expanded permissions would be needed.

No budget adjustment, new purchase, account switch or restart is authorised by this worksheet. An assistant may propose a change and explain the trade-off; the spending approver decides separately.

## Demonstration

Illustrative scenario, not a client case study.

A small fictional Bengaluru appliance repair business wants help drafting replies to routine service enquiries. The assistant may draft from an approved service list. The office manager must verify factual details before any reply leaves the team. It must not send messages, book a technician, quote an unapproved price or handle payment.

The following numbers are invented for arithmetic practice. They are not provider prices or a live test.

**Agreed boundary**

- One useful job = one unique enquiry reply accepted by the office manager.
- Period = one week; incremental budget ₹100, with ₹20 reserved for delayed charges. No other commitments.
- Job ceiling ₹18; maximum two paid draft attempts per job, no external paid tools. Manual fallback: office manager drafts the reply.
- Platform subscription is a separate fictional ₹500 per month shared by the office. Its cost is not allocated to these enquiries in this example.
- Pretend a bounded model action costs at most ₹12 (fictional maximum for this exercise including all applicable charges), with reported actual amounts below. One worker processes jobs sequentially.
- Owner: office manager. Billing approver: business owner. No extra credits or spending increases approved.

**Run 1: normal enquiry**

Before action Q-01/A1, job funds ₹18 and period funds ₹80. Reserve ₹12. The action returns a checked draft and usage shows ₹7 charged. Settle ₹7; release ₹5. Job funds now ₹11; period funds ₹73. The manager accepts the reply, which remains a draft for review/send separately. No further calls are required.

**Run 2: difficult enquiry**

Q-02 asks for an unverified arrival promise. First draft reserves ₹12, reports ₹8 charged and leaves ₹10 in the job. The approved facts do not contain an arrival time, so the manager rejects the draft. Another attempt could cost ₹12. Although the period budget could cover it, the job ceiling cannot. Block the second call and hand the enquiry to the manager. No promise is made.

**Run 3: timeout**

Q-03/A1 reserves ₹12 and times out. The charge is unknown. Keep ₹12 pending, leave at most ₹6 available for the job, and stop new paid work for this run. Do not mark it complete or retry the request. The manager may draft manually while the billing administrator reconciles the original attempt.

| Job | Action | Started? | Reserved at start | Confirmed charge | Pending now | Outcome |
| --- | --- | --- | ---: | ---: | ---: | --- |
| Q-01 | A1 | Yes | ₹12 | ₹7 | ₹0 | Accepted |
| Q-02 | A1 | Yes | ₹12 | ₹8 | ₹0 | Rejected; unsupported promise |
| Q-02 | A2 | No | ₹0 | ₹0 | ₹0 | Blocked, ₹12 estimate exceeds ₹10 remaining |
| Q-03 | A1 | Yes | ₹12 | Unknown | ₹12 | Timeout; held for reconciliation |

**Worked reconciliation**

- Three jobs started, one accepted, one handed to a person, one held.
- Known charges = ₹7 + ₹8 = ₹15.
- Outstanding reservation = ₹12, not a confirmed charge.
- Remaining spendable period funds = ₹100 − ₹20 safety reserve − ₹15 confirmed − ₹12 pending = ₹53.
- Confirmed incremental charge per accepted AI job so far = ₹15 ÷ 1 = ₹15 (incomplete while Q-03 is pending). The ₹500 monthly seat cost and human review time stay separate.
- If Q-03 later reports ₹6 charged, settle it once, release ₹6, and update confirmed charges to ₹21, pending to ₹0, available period funds to ₹59. If its output never reaches review it remains not accepted; the final incremental cost per accepted AI job is ₹21, assuming no other charges and no other accepted AI job. The manual fallback's time remains separate.
- Decision: keep the job limit, use manual handling for uncertain promises, reconcile Q-03 before resuming paid work. No larger budget authorised.

## Quality check

Use these checks on completed sheets and sample records before trusting a workflow.

| Check | Pass condition |
| --- | --- |
| Scope and owner | One measurable job, named review owner and spending approver. |
| Cost categories | Fixed, included, incremental and unknown costs are separate; price and account evidence is recorded. |
| Budget and units | Same units within each ledger; job and period ceilings, reserve and attempt caps are explicit. |
| Pre-action decision | A too-expensive next action is blocked before dispatch even if the period can still afford it. |
| Unknown charge | A timeout leaves a reservation pending; no duplicate retry or false completion. |
| Accounting | Confirmed and pending amounts reconcile; each action settles once; no failed attempt is omitted. |
| Output value | Acceptance criteria are met before counting a job; zero accepted jobs never yields a zero cost ratio. |
| Exceptions | No automatic purchases or account changes; owner decision and safe fallback recorded. |
| Actual controls | The owner confirms whether controls merely alert or enforce a limit; unsupported limits are not claimed. |

Illustrative verification: Q-02 blocks because ₹12 > ₹10; Q-03 retains ₹12 pending; the initial available period balance is ₹53, changing to ₹59 only after a hypothetical verified ₹6 charge. These arithmetic cases illustrate the expected decisions. They are not a software, billing or platform test.

## Limits and human review

A worksheet is not an installed billing controller and cannot guarantee the cost of a real AI run. Usage records can lag, reported estimates can differ from invoices, and provider-side limits may behave differently from a per-job limit. Some tasks have no reliable advance price. A spent allowance is not necessarily a new monetary charge. Verify current terms and controls with the actual billing owner; keep a safety reserve and stop when uncertainty makes another paid action unsafe.

For a software implementation, a qualified developer must handle concurrent reservations, persistence, unique attempt IDs, pricing changes, timeout reconciliation and actual blocking. Do not deploy a paid integration based solely on this file. No customer-facing action, payment, or permission change is approved by filling it in.

## Edition notes

- Version 1.0.
- Provider-neutral operating worksheet; no account, API, software or payment configuration required.
- Fictional demonstration checked by arithmetic and decision logic only. Runtime, billing enforcement and integrations not tested.
- Recheck the rate evidence, limits and approved spend boundary whenever plans, models, tools or workflow volume change.
