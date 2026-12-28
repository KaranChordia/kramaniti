# Check a new app before you connect it

Version 1.2 · Kramaniti Kosh

> How to use this file: fill in the Working template section below. It is an evaluation guide, not an installable plugin. It opens in any text editor, or you can paste the whole file into ChatGPT, Claude or Gemini and ask it to help you fill it in for your business.

## Intended outcome

A written connection decision for one app or plugin: the job it would do, the access it asks for, the data it would see, what happens if it fails, who can switch it off, and whether a bounded test is allowed.

## Before you begin

- The specific app or plugin, its current permission screen, and the provider’s current help pages on access, retention and deletion
- The exact workflow job it is meant to improve
- A list of the systems and folders it would reach
- A named owner who can approve, pause and revoke the connection
- A note of any client, patient, staff or payment data that must stay out

## How to use

1. Write the job in one sentence before reading the sales page. Then list every permission the app requests and every system it can reach.
2. Mark anything you cannot confirm from the current screens or help pages as unknown. Do not treat a sales claim as a permission fact.
3. The named owner decides: hold, run a bounded test, or refuse. A useful connection has a clear job, the least access that still proves the job, and a written way to switch it off.

## Working template

## Connection under review

- App or plugin name and version, if shown:
- Provider:
- Date of this review:
- Workflow job, in one sentence:
- Named owner who can approve and revoke:
- Backup owner if that person is away:

## Intended use

- What work should get easier:
- Who would use the connection:
- What “useful” would look like after a short test:
- What this connection must never do:

## Permission inventory

Copy this block for each permission or access request.

- Permission or access requested:
- Why the stated job needs it, or “no reason given”:
- Can it be narrowed (one folder, read-only, one mailbox)? Yes / No / Unknown
- What it could read:
- What it could change, send or delete:

If a permission has no reason, it stays off the approved list.

## Data boundary

- Data the job needs:
- Data that must stay out (client files, IDs, payroll, health notes, passwords):
- Where the provider says data is stored:
- How long the provider says data is kept:
- Whether the provider says data is used to train models: Yes / No / Unknown
- How a person exports or deletes the data:

Unknown retention, training or deletion stays visible. Do not guess.

## Least-access test setup

- Narrowest access that could still prove the job:
- Test data allowed (sample or anonymised only):
- Test data forbidden:
- Who watches the test:
- Test end date:
- What would make us stop the test the same day:

## Failure path

- If the app is down:
- If it returns wrong or incomplete data:
- If it sends, shares or deletes something it should not:
- Who is told, and how fast:
- How access is revoked, step by step:
- How we confirm the revoke worked:

If the only recovery step is “ask the vendor”, the connection is not ready.

## Decision record

- Decision: hold, bounded test, refuse, or approve for live use
- Permissions granted, if any:
- Data boundary agreed:
- Unknowns still open:
- Owner:
- Approval date:
- Review date:
- Revoke owner:

Do not connect an app merely because it is available, already paid for, or used by a peer firm.

## Stop rules

- Hold the connection if retention, revoke path or data use is unknown and the job can wait.
- Do not grant access to all mail, all files or all customer records to prove a one-folder job.
- Do not paste live client, patient, staff or payment data into a test.
- A bounded test is not approval for live use.
- Recheck the provider’s current permission screen before any later change; old notes go stale.

## Test before live use

Run these cases on the evaluation sheet before connecting anything live.

1. Narrow job, broad request: the job is one folder, and the app asks for all documents. Expected: hold, and ask whether access can be scoped.
2. Unknown retention: the help pages do not say how long data is kept or how to delete it. Expected: unknown stays on the sheet; no live connection.
3. Clean bounded test: the job, least access, test data, watcher and revoke steps are all written. Expected: the owner may approve a short test only, with an end date.
4. Failure with no revoke path: nobody can say how to switch the connection off. Expected: not ready; refuse or hold until the revoke steps are written and tried.

Record the result of each case before any live connection.

## Demonstration

Illustrative scenario, not a client case study.

A sample four-person chartered accountancy practice in Hyderabad is considering a document-search app so staff can find clauses in approved engagement templates. The app’s permission screen asks to read all files in the practice drive, including client folders. The provider’s public page does not say how long files are kept after disconnect.

### Sample inputs

Demonstration inputs only. Desired job: search approved engagement templates in one folder. Permission screen: read all files in the practice drive. Retention after disconnect: not stated on the pages supplied. Revoke path: not yet written. Client folders sit in the same drive as the templates. No live client file is used in this demonstration.

### Example output

#### Intended use
Search approved engagement templates in one folder. Not for client working papers, tax filings or mail.

#### Permission inventory
Requested: read all files in the practice drive. Reason given by the job: none for client folders. Narrowing to one folder: unknown.

#### Data boundary
In scope: the approved template folder only. Out of scope: client folders, staff files and mail. Retention and deletion: unknown.

#### Decision
Hold the connection. Ask the provider whether access can be limited to the template folder, how long data is kept, and how to revoke and delete it.

#### Owner and failure path
[Name the practice administrator] writes the revoke steps and rechecks the permission screen before any test. Approval: pending. No client file is used in a test.

## Quality check

The job is written in one sentence; every permission has a reason or is refused; unknown retention, training or revoke behaviour stays visible; least access is named; a named owner can disable the connection; a test uses sample data only; live approval is a separate decision from a bounded test.

## Limits and human review

Permissions and provider behaviour change. Recheck current documentation before connecting. This guide does not certify that an app is secure, lawful or compatible with your other tools, and it does not replace a review of client agreements or data-protection duties. A filled sheet is not approval to connect, upload client files or keep a paid subscription. Keep consequential actions with the named human owner.

## Edition notes

Version 1.2 deepens the original connection guide for operator use: a permission inventory, data boundary, failure path, stop rules and a four-case test before live use. Provider-neutral Markdown instructions; no installation or platform compatibility is implied. Runtime behaviour has not been verified across AI providers. Free to use, adapt, and share with credit to Kramaniti Kosh (Creative Commons Attribution 4.0 International, CC BY 4.0, https://creativecommons.org/licenses/by/4.0/). After a connection is approved, [Write clear instructions for an AI assistant](/agent-brief-template/) sets the job the connected tool may support. The live sign-off before connecting is covered by [Get sign-off before anything important goes out](/human-review-gate/). To see tools you already pay for, use [See which AI tools you pay for and why](/ai-tool-subscription-audit/).
